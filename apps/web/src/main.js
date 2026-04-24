import './index.css';
import { companies, regionOptions, REGION_LABELS } from './data/companies';

const root = document.getElementById('root');
const defaultCenter = { lat: 37.5283, lng: 126.8724 };

let selectedId = null;
let hoveredId = null;
let query = '';
let region = 'all';
let map = null;
const markers = {};

const loadGoogleMaps = (apiKey) => {
  if (window.google) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.defer = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

const getFiltered = () => {
  const q = query.toLowerCase().trim();
  return companies.filter((company) => {
    const byRegion = region === 'all' || company.region === region;
    if (!byRegion) return false;
    if (!q) return true;
    const pool = [company.name, company.industry, ...company.certifications, ...company.awards].join(' ').toLowerCase();
    return pool.includes(q);
  });
};

const markerIcon = (isActive) => ({
  path: google.maps.SymbolPath.CIRCLE,
  scale: isActive ? 10 : 7,
  fillColor: isActive ? '#0284c7' : '#0ea5e9',
  fillOpacity: 1,
  strokeColor: '#ffffff',
  strokeWeight: 2
});

const renderModal = (company) => {
  const modal = document.getElementById('modal');
  if (!company) {
    modal.innerHTML = '';
    modal.className = '';
    return;
  }

  modal.className = 'card modal';
  modal.innerHTML = `
    <button class="close-btn" id="close-modal">닫기 ✕</button>
    <div class="modal-head">
      <img src="${company.logo}" alt="${company.name} 로고" class="logo" />
      <div>
        <h2>${company.name}</h2>
        <p class="company-meta">${company.industry}</p>
      </div>
    </div>
    <img src="${company.images[0]}" alt="${company.name} 기업소개" class="hero" />
    <ul class="meta-list">
      <li><strong>근로자수:</strong> ${company.employees}명</li>
      <li><strong>정부인증:</strong> ${company.certifications.join(', ')}</li>
      <li><strong>수상내역:</strong> ${company.awards.join(', ')}</li>
      <li><strong>복지혜택:</strong> ${company.benefits.join(', ')}</li>
      <li><strong>근무환경특징:</strong> ${company.workEnvironment.join(', ')}</li>
    </ul>
    <a href="${company.website}" target="_blank" rel="noreferrer" class="site-link">홈페이지 방문</a>
  `;
  document.getElementById('close-modal').onclick = () => {
    selectedId = null;
    refresh();
  };
};

const syncMarkers = (filtered) => {
  if (!map || !window.google) return;

  Object.values(markers).forEach((marker) => marker.setMap(null));
  Object.keys(markers).forEach((k) => delete markers[k]);

  filtered.forEach((company) => {
    const marker = new google.maps.Marker({
      map,
      position: { lat: company.lat, lng: company.lng },
      title: company.name,
      icon: markerIcon(company.id === selectedId || company.id === hoveredId)
    });
    marker.addListener('click', () => {
      selectedId = company.id;
      map.panTo({ lat: company.lat, lng: company.lng });
      map.setZoom(14);
      refresh();
    });
    markers[company.id] = marker;
  });
};

const renderList = (filtered) => {
  const list = document.getElementById('company-list');
  document.getElementById('company-count').textContent = `총 ${filtered.length}개 기업 표시`;
  list.innerHTML = filtered
    .map(
      (company) => `
      <li class="list-item" data-id="${company.id}">
        <p class="company-name">${company.name}</p>
        <p class="company-meta">${REGION_LABELS[company.region]} · ${company.industry}</p>
      </li>`
    )
    .join('');

  list.querySelectorAll('.list-item').forEach((item) => {
    const company = companies.find((c) => c.id === item.dataset.id);
    item.addEventListener('mouseenter', () => {
      hoveredId = company.id;
      refresh();
    });
    item.addEventListener('mouseleave', () => {
      hoveredId = null;
      refresh();
    });
    item.addEventListener('click', () => {
      selectedId = company.id;
      map?.panTo({ lat: company.lat, lng: company.lng });
      map?.setZoom(14);
      refresh();
    });
  });
};

const refresh = () => {
  const filtered = getFiltered();
  renderList(filtered);
  syncMarkers(filtered);
  renderModal(companies.find((c) => c.id === selectedId));
};

const mount = async () => {
  root.innerHTML = `
    <div class="page">
      <header class="header">
        <h1 class="title">기업성장브릿지 맵</h1>
        <p class="subtitle">영등포구, 강서구, 양천구의 우수 기업을 홍보하는 인터랙티브 포털</p>
      </header>
      <main class="layout">
        <section class="card sidebar">
          <h2 class="section-title">기업 검색 및 필터</h2>
          <input id="search" class="search" placeholder="기업명, 업종, 인증, 수상내역 검색" />
          <div id="filters" class="filters"></div>
          <p id="company-count" class="count"></p>
          <ul id="company-list" class="list"></ul>
        </section>
        <section class="card map-card">
          <div id="map" class="map"></div>
          <div id="map-overlay" class="map-overlay">지도를 불러오는 중입니다. (.env 파일에 VITE_GOOGLE_MAPS_API_KEY 설정 필요)</div>
        </section>
      </main>
      <aside id="modal"></aside>
    </div>
  `;

  const filters = document.getElementById('filters');
  filters.innerHTML = regionOptions
    .map((option) => `<button class="filter-btn ${option.value === 'all' ? 'on' : 'off'}" data-region="${option.value}">${option.label}</button>`)
    .join('');

  document.getElementById('search').addEventListener('input', (e) => {
    query = e.target.value;
    refresh();
  });

  filters.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      region = button.dataset.region;
      filters.querySelectorAll('button').forEach((b) => b.className = 'filter-btn off');
      button.className = 'filter-btn on';
      refresh();
    });
  });

  refresh();

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) return;

  await loadGoogleMaps(apiKey);
  map = new google.maps.Map(document.getElementById('map'), {
    center: defaultCenter,
    zoom: 12,
    mapTypeControl: false,
    streetViewControl: false
  });
  document.getElementById('map-overlay').style.display = 'none';
  refresh();
};

mount();
