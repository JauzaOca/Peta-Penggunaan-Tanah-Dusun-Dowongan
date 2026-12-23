/* ==========================================================================
   Peta Tematik Penggunaan Tanah Dusun Dowongan — Interactive WebGIS Engine
   Powered by bundled OpenLayers 10.7.0 (100% self-contained)
   ========================================================================== */
(function () {
    'use strict';

    // ----------------------------------------------------------------------
    // 1. Color Palettes & Thematic Configurations
    // ----------------------------------------------------------------------
    var THEMES = {
        Pengg_Umum: {
            title: 'Legenda Penggunaan Tanah',
            getter: function (f) { return f.get('Pengg_Umum') || 'Lainnya'; },
            format: cleanBracketLabel,
            colors: {
                '[6] Permukiman': '#E07A38',
                '[3] Pertanian': '#52A663',
                '[2] Padang': '#A8C66C',
                '[11] Ekonomi/Jasa': '#C94A5A',
                '[13] Fasilitas Umum / Sosial': '#7C5CBF',
                '[8] Industri': '#5C6F82',
                '[5] Perairan Darat': '#2F94C9',
                '[4] Tanah Terbuka': '#D8B979',
                '[10] Peternakan': '#8E6B4F',
                '[7] Instalasi': '#334155',
                'Lainnya': '#94A3B8'
            },
            order: [
                '[6] Permukiman',
                '[3] Pertanian',
                '[2] Padang',
                '[11] Ekonomi/Jasa',
                '[8] Industri',
                '[13] Fasilitas Umum / Sosial',
                '[4] Tanah Terbuka',
                '[5] Perairan Darat',
                '[7] Instalasi',
                '[10] Peternakan'
            ]
        },
        Pem_Tanah: {
            title: 'Legenda Status Pendaftaran',
            getter: function (f) { return f.get('Pem_Tanah') || 'Tidak Diketahui'; },
            format: function (v) { return v; },
            colors: {
                'Tanah Terdaftar': '#218A66',
                'Tanah Belum Terdaftar (Tanah Adat)': '#D9822B',
                'Tanah Belum Terdaftar (Tanah Negara)': '#3B82B6',
                'Tidak Diketahui': '#94A3B8'
            },
            order: [
                'Tanah Terdaftar',
                'Tanah Belum Terdaftar (Tanah Adat)',
                'Tanah Belum Terdaftar (Tanah Negara)'
            ]
        },
        Penguasaan: {
            title: 'Legenda Penguasaan Tanah',
            getter: function (f) { return f.get('Penguasaan') || 'Tidak Diketahui'; },
            format: function (v) { return v; },
            colors: {
                'Pemilik': '#2A7E66',
                'Bukan Pemilik (Lainnya)': '#E09F3E',
                'Pemerintah': '#2E6DA4',
                'Badan Hukum': '#6A5D9E',
                'Bukan Pemilik (Sewa)': '#D16A4C',
                'Bukan Pemilik (Penggarap)': '#84A94B',
                'Bersama/Ulayat': '#3D9A9B',
                'Bukan Pemilik (Pinjam Pakai)': '#B57282',
                'Tidak ada Penguasaan Tanah': '#94A3B8'
            }
        },
        Indi_Terla: {
            title: 'Legenda Indikasi Terlantar',
            getter: function (f) { return f.get('Indi_Terla') || 'Tidak Diketahui'; },
            format: function (v) { return v; },
            colors: {
                'Tidak Terlantar': '#2D9C73',
                'Terindikasi Terlantar': '#DC3E3E',
                'Tidak Diketahui': '#94A3B8'
            },
            order: ['Tidak Terlantar', 'Terindikasi Terlantar']
        },
        RTRW: {
            title: 'Legenda Wilayah RT / RW',
            getter: function (f) { return 'RW ' + (f.get('RW') || '-') + ' · RT ' + (f.get('RT') || '-'); },
            format: function (v) { return v; },
            colors: {
                'RW 16 · RT 01': '#2B7A78',
                'RW 16 · RT 02': '#3AAFA9',
                'RW 16 · RT 03': '#7EC4B6',
                'RW 17 · RT 04': '#D97736',
                'RW 17 · RT 05': '#E89B4D',
                'RW 17 · RT 06': '#F0C070'
            },
            order: [
                'RW 16 · RT 01',
                'RW 16 · RT 02',
                'RW 16 · RT 03',
                'RW 17 · RT 04',
                'RW 17 · RT 05',
                'RW 17 · RT 06'
            ]
        }
    };

    var BASEMAPS = [
        {
            id: 'hybrid',
            name: 'Google Hybrid',
            sub: 'Satelit + Label',
            previewClass: 'hybrid',
            url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
            attribution: '© Google Maps',
            maxZoom: 21
        },
        {
            id: 'satellite',
            name: 'Google Satelit',
            sub: 'Citra Bersih',
            previewClass: 'satellite',
            url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
            attribution: '© Google Maps',
            maxZoom: 21
        },
        {
            id: 'osm',
            name: 'OpenStreetMap',
            sub: 'Peta Jalan',
            previewClass: 'osm',
            url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            attribution: '© OpenStreetMap',
            maxZoom: 19
        },
        {
            id: 'topo',
            name: 'Esri Topo',
            sub: 'Topografi',
            previewClass: 'topo',
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
            attribution: '© Esri',
            maxZoom: 19
        },
        {
            id: 'light',
            name: 'Carto Positron',
            sub: 'Terang Minimalis',
            previewClass: 'light',
            url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png',
            attribution: '© CARTO / OSM',
            maxZoom: 20
        },
        {
            id: 'dark',
            name: 'Carto Dark',
            sub: 'Kontras Gelap',
            previewClass: 'dark',
            url: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
            attribution: '© CARTO / OSM',
            maxZoom: 20
        }
    ];

    // ----------------------------------------------------------------------
    // 2. Formatting & Utility Helpers
    // ----------------------------------------------------------------------
    function esc(str) {
        if (str === null || str === undefined) return '';
        return String(str).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function cleanBracketLabel(val) {
        if (!val) return '-';
        return String(val).replace(/^\[\d+\]\s*/, '');
    }

    function formatDetailUsage(val) {
        if (!val) return '-';
        var s = String(val).trim();
        if (/^choice_\d+$/i.test(s)) {
            return 'Belum terklasifikasi (' + s + ')';
        }
        return s.replace(/^\[\d+\]\s*/, '');
    }

    function formatNumberID(num, decimals) {
        return Number(num).toLocaleString('id-ID', {
            minimumFractionDigits: decimals || 0,
            maximumFractionDigits: decimals || 0
        });
    }

    function formatAreaM2(m2) {
        return formatNumberID(m2, 0) + ' m²';
    }

    function formatAreaHa(m2) {
        return formatNumberID(m2 / 10000, 2) + ' ha';
    }

    function formatLength(meters) {
        if (meters >= 1000) {
            return formatNumberID(meters / 1000, 2) + ' km';
        }
        return formatNumberID(meters, 1) + ' m';
    }

    function toDMS(deg, isLat) {
        var dir = isLat ? (deg >= 0 ? 'LU' : 'LS') : (deg >= 0 ? 'BT' : 'BB');
        var abs = Math.abs(deg);
        var d = Math.floor(abs);
        var mFloat = (abs - d) * 60;
        var m = Math.floor(mFloat);
        var s = ((mFloat - m) * 60).toFixed(1);
        return d + '°' + String(m).padStart(2, '0') + "'" + String(s).padStart(4, '0') + '"' + dir;
    }

    function showToast(msg, type) {
        var container = document.getElementById('toastContainer');
        var el = document.createElement('div');
        el.className = 'toast' + (type ? ' ' + type : '');
        el.textContent = msg;
        container.appendChild(el);
        setTimeout(function () {
            el.style.transition = 'opacity 220ms ease, transform 220ms ease';
            el.style.opacity = '0';
            el.style.transform = 'translateY(8px)';
            setTimeout(function () { el.remove(); }, 240);
        }, 2600);
    }

    function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                showToast((label || 'Teks') + ' berhasil disalin', 'success');
            }).catch(function () { fallbackCopy(text, label); });
        } else {
            fallbackCopy(text, label);
        }
    }

    function fallbackCopy(text, label) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast((label || 'Teks') + ' berhasil disalin', 'success');
        } catch (e) {
            showToast('Tidak dapat menyalin teks', 'error');
        }
        ta.remove();
    }

    // ----------------------------------------------------------------------
    // 3. Application State
    // ----------------------------------------------------------------------
    var state = {
        thematicMode: 'Pengg_Umum',
        hiddenClasses: {}, // keyed by thematicMode -> Set-like object
        filters: {
            nub: '',
            rw: '',
            rt: '',
            use: '',
            status: '',
            penguasaan: '',
            terlantar: ''
        },
        parcelOpacity: 0.85,
        showParcelLabels: false,
        showBoundaryLabels: true,
        hoverMode: true,
        coordDMS: false,
        statMetric: 'area', // 'area' | 'count'
        activeBasemap: 'hybrid',
        activeTool: null, // null | 'line' | 'area' | 'pin'
        selectedFeature: null,
        hoveredFeature: null,
        filteredFeatures: [],
        drawerOpen: false,
        drawerSearch: '',
        sortKey: 'NUB',
        sortDir: 'asc',
        page: 1,
        pageSize: 50
    };

    // ----------------------------------------------------------------------
    // 4. Parse GeoJSON Layers & Precompute Geodesic Area + Centroids
    // ----------------------------------------------------------------------
    var geojsonFormat = new ol.format.GeoJSON();

    var boundaryFeatures = geojsonFormat.readFeatures(json_BATASKECAMATAN_1, {
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
    });

    var parcelFeatures = geojsonFormat.readFeatures(json_PENGGUNAANTANAHDUSUNDOWONGAN_2, {
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
    });

    var dowonganExtent = ol.extent.createEmpty();
    var slemanExtent = ol.extent.createEmpty();

    parcelFeatures.forEach(function (f, idx) {
        var geom = f.getGeometry();
        var area = ol.sphere.getArea(geom, { projection: 'EPSG:3857' });
        f.set('_id', idx);
        f.set('_area', area);
        f.set('_rtrw', 'RW ' + (f.get('RW') || '-') + ' · RT ' + (f.get('RT') || '-'));
        f.set('_visible', true);
        ol.extent.extend(dowonganExtent, geom.getExtent());
    });

    boundaryFeatures.forEach(function (f) {
        ol.extent.extend(slemanExtent, f.getGeometry().getExtent());
    });

    state.filteredFeatures = parcelFeatures.slice();

    // ----------------------------------------------------------------------
    // 5. OpenLayers Map, Basemaps & Vector Layers
    // ----------------------------------------------------------------------
    var basemapLayers = {};
    BASEMAPS.forEach(function (bm) {
        basemapLayers[bm.id] = new ol.layer.Tile({
            visible: bm.id === state.activeBasemap,
            source: new ol.source.XYZ({
                url: bm.url,
                attributions: bm.attribution,
                maxZoom: bm.maxZoom,
                crossOrigin: 'anonymous'
            })
        });
    });

    var boundarySource = new ol.source.Vector({ features: boundaryFeatures });
    var boundaryLayer = new ol.layer.Vector({
        source: boundarySource,
        opacity: 0.9,
        zIndex: 10,
        style: function (feature, resolution) {
            var name = feature.get('NAMOBJ') ? String(feature.get('NAMOBJ')) : '';
            var isTarget = name.toLowerCase() === 'banyuraden';
            var isDark = state.activeBasemap === 'dark' || state.activeBasemap === 'hybrid' || state.activeBasemap === 'satellite';
            var strokeColor = isTarget
                ? (isDark ? 'rgba(251,191,36,0.95)' : 'rgba(180,83,9,0.92)')
                : (isDark ? 'rgba(253,224,71,0.45)' : 'rgba(100,116,139,0.52)');
            var textObj;
            if (state.showBoundaryLabels && name && (isTarget ? resolution < 18 : resolution < 10)) {
                textObj = new ol.style.Text({
                    text: name.toUpperCase(),
                    font: isTarget
                        ? "700 12px 'Plus Jakarta Sans', sans-serif"
                        : "600 10.5px 'Plus Jakarta Sans', sans-serif",
                    fill: new ol.style.Fill({ color: isTarget ? '#fef3c7' : '#ffffff' }),
                    stroke: new ol.style.Stroke({ color: 'rgba(15,23,42,0.85)', width: 3.5 }),
                    overflow: false
                });
            }
            return new ol.style.Style({
                stroke: new ol.style.Stroke({
                    color: strokeColor,
                    lineDash: isTarget ? [10, 6] : [5, 6],
                    lineCap: 'round',
                    width: isTarget ? 2.6 : 1.2
                }),
                fill: isTarget ? new ol.style.Fill({ color: 'rgba(245,158,11,0.04)' }) : undefined,
                text: textObj
            });
        }
    });

    function getThemeColor(themeKey, classVal) {
        var cfg = THEMES[themeKey];
        if (cfg.colors[classVal]) return cfg.colors[classVal];
        return '#94A3B8';
    }

    function hexToRgba(hex, alpha) {
        var h = hex.replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        var r = parseInt(h.slice(0, 2), 16);
        var g = parseInt(h.slice(2, 4), 16);
        var b = parseInt(h.slice(4, 6), 16);
        return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }

    var parcelStyleCache = {};
    var parcelSource = new ol.source.Vector({ features: parcelFeatures });
    var parcelLayer = new ol.layer.Vector({
        source: parcelSource,
        opacity: state.parcelOpacity,
        zIndex: 20,
        style: function (feature, resolution) {
            if (!feature.get('_visible')) return null;
            var themeKey = state.thematicMode;
            var cfg = THEMES[themeKey];
            var clsVal = cfg.getter(feature);
            var hex = getThemeColor(themeKey, clsVal);
            var showLbl = state.showParcelLabels && resolution < 1.1;
            var cacheKey = themeKey + '|' + clsVal + '|' + (showLbl ? feature.get('NUB') : '') + '|' + (resolution < 2.2 ? '1' : '0');
            if (!showLbl && parcelStyleCache[cacheKey]) {
                return parcelStyleCache[cacheKey];
            }
            var style = new ol.style.Style({
                fill: new ol.style.Fill({ color: hexToRgba(hex, 0.92) }),
                stroke: new ol.style.Stroke({
                    color: 'rgba(18, 32, 28, 0.55)',
                    width: resolution < 2.2 ? 1.1 : 0.6
                }),
                text: showLbl ? new ol.style.Text({
                    text: String(feature.get('NUB') || '').slice(-5),
                    font: "600 10px 'JetBrains Mono', monospace",
                    fill: new ol.style.Fill({ color: '#142420' }),
                    stroke: new ol.style.Stroke({ color: 'rgba(255,255,255,0.9)', width: 2.5 }),
                    overflow: false
                }) : undefined
            });
            if (!showLbl) parcelStyleCache[cacheKey] = style;
            return style;
        }
    });

    // Hover highlight overlay
    var hoverSource = new ol.source.Vector();
    var hoverLayer = new ol.layer.Vector({
        source: hoverSource,
        zIndex: 25,
        style: new ol.style.Style({
            fill: new ol.style.Fill({ color: 'rgba(255, 255, 255, 0.28)' }),
            stroke: new ol.style.Stroke({ color: '#ffffff', width: 2.4 })
        })
    });

    // Selected parcel overlay
    var selectSource = new ol.source.Vector();
    var selectLayer = new ol.layer.Vector({
        source: selectSource,
        zIndex: 26,
        style: new ol.style.Style({
            fill: new ol.style.Fill({ color: 'rgba(251, 191, 36, 0.25)' }),
            stroke: new ol.style.Stroke({ color: '#f59e0b', width: 3.4 })
        })
    });

    // Measurement & Pin layers
    var measureSource = new ol.source.Vector();
    var measureLayer = new ol.layer.Vector({
        source: measureSource,
        zIndex: 30,
        style: new ol.style.Style({
            fill: new ol.style.Fill({ color: 'rgba(27, 94, 75, 0.2)' }),
            stroke: new ol.style.Stroke({ color: '#1b5e4b', width: 2.8, lineDash: [8, 5] }),
            image: new ol.style.Circle({
                radius: 5,
                fill: new ol.style.Fill({ color: '#1b5e4b' }),
                stroke: new ol.style.Stroke({ color: '#fff', width: 2 })
            })
        })
    });

    var pinSource = new ol.source.Vector();
    var pinLayer = new ol.layer.Vector({
        source: pinSource,
        zIndex: 31,
        style: new ol.style.Style({
            image: new ol.style.Circle({
                radius: 7,
                fill: new ol.style.Fill({ color: '#c93b3b' }),
                stroke: new ol.style.Stroke({ color: '#ffffff', width: 2.5 })
            })
        })
    });

    // Geolocation layer
    var geoSource = new ol.source.Vector();
    var geoLayer = new ol.layer.Vector({
        source: geoSource,
        zIndex: 32
    });

    var allLayers = BASEMAPS.map(function (bm) { return basemapLayers[bm.id]; }).concat([
        boundaryLayer,
        parcelLayer,
        hoverLayer,
        selectLayer,
        measureLayer,
        pinLayer,
        geoLayer
    ]);

    var map = new ol.Map({
        target: 'map',
        layers: allLayers,
        controls: [
            new ol.control.ScaleLine({
                target: document.getElementById('scaleWrap'),
                units: 'metric',
                minWidth: 72
            })
        ],
        view: new ol.View({
            center: ol.extent.getCenter(dowonganExtent),
            zoom: 16,
            minZoom: 10,
            maxZoom: 22
        })
    });

    // Fit nicely to Dusun Dowongan accounting for left sidebar on desktop
    function fitDowongan(animate) {
        var padLeft = (window.innerWidth > 680 && !sidebarEl.classList.contains('collapsed')) ? 400 : 48;
        var padBottom = state.drawerOpen ? 330 : 64;
        map.getView().fit(dowonganExtent, {
            padding: [76, 68, padBottom, padLeft],
            duration: animate ? 500 : 0,
            maxZoom: 18
        });
    }

    // ----------------------------------------------------------------------
    // 6. DOM References
    // ----------------------------------------------------------------------
    var appShell = document.getElementById('appShell');
    var sidebarEl = document.getElementById('sidebar');
    var sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    var popupEl = document.getElementById('popup');
    var popupContentEl = document.getElementById('popup-content');
    var hoverTooltipEl = document.getElementById('hoverTooltip');
    var modeBannerEl = document.getElementById('modeBanner');
    var modeBannerTextEl = document.getElementById('modeBannerText');
    var modeBannerCancelBtn = document.getElementById('modeBannerCancel');

    var printDateEl = document.getElementById('printDate');
    printDateEl.textContent = new Date().toLocaleDateString('id-ID', {
        day: 'numeric', month: 'long', year: 'numeric'
    });

    // Collapse sidebar by default on small mobile screens
    if (window.innerWidth <= 680) {
        sidebarEl.classList.add('collapsed');
        sidebarToggleBtn.setAttribute('aria-expanded', 'false');
    }

    // Initial fit
    fitDowongan(false);

    // Popup overlay
    var popupOverlay = new ol.Overlay({
        element: popupEl,
        autoPan: {
            animation: { duration: 250 },
            margin: 60
        },
        positioning: 'bottom-center',
        offset: [0, -10]
    });
    map.addOverlay(popupOverlay);

    function closePopup() {
        popupOverlay.setPosition(undefined);
        popupEl.style.display = 'none';
        selectSource.clear();
        state.selectedFeature = null;
        highlightSelectedTableRow();
    }

    // ----------------------------------------------------------------------
    // 7. Filtering Logic & Legend / Stats Synchronization
    // ----------------------------------------------------------------------
    function getHiddenMap(themeKey) {
        if (!state.hiddenClasses[themeKey]) state.hiddenClasses[themeKey] = {};
        return state.hiddenClasses[themeKey];
    }

    function countActiveFilters() {
        var c = 0;
        var f = state.filters;
        if (f.nub) c++;
        if (f.rw) c++;
        if (f.rt) c++;
        if (f.use) c++;
        if (f.status) c++;
        if (f.penguasaan) c++;
        if (f.terlantar) c++;
        var hidden = getHiddenMap(state.thematicMode);
        Object.keys(hidden).forEach(function (k) {
            if (hidden[k]) c++;
        });
        return c;
    }

    function applyFilters() {
        var f = state.filters;
        var nubQ = f.nub.trim().toLowerCase();
        var themeCfg = THEMES[state.thematicMode];
        var hidden = getHiddenMap(state.thematicMode);

        var matched = [];
        var totalArea = 0;

        parcelFeatures.forEach(function (feat) {
            var ok = true;
            if (nubQ && String(feat.get('NUB') || '').toLowerCase().indexOf(nubQ) === -1) ok = false;
            if (ok && f.rw && String(feat.get('RW')) !== f.rw) ok = false;
            if (ok && f.rt && String(feat.get('RT')) !== f.rt) ok = false;
            if (ok && f.use && feat.get('Pengg_Umum') !== f.use) ok = false;
            if (ok && f.status && feat.get('Pem_Tanah') !== f.status) ok = false;
            if (ok && f.penguasaan && feat.get('Penguasaan') !== f.penguasaan) ok = false;
            if (ok && f.terlantar && feat.get('Indi_Terla') !== f.terlantar) ok = false;
            if (ok && hidden[themeCfg.getter(feat)]) ok = false;

            feat.set('_visible', ok);
            if (ok) {
                matched.push(feat);
                totalArea += feat.get('_area') || 0;
            }
        });

        state.filteredFeatures = matched;
        parcelSource.changed();

        // Update filter summary banner
        document.getElementById('filterCountText').textContent = matched.length + ' / ' + parcelFeatures.length;
        document.getElementById('filterAreaText').textContent = formatAreaHa(totalArea);

        // Update active chip in top bar
        var activeCount = countActiveFilters();
        var chipEl = document.getElementById('activeFilterChip');
        var chipTextEl = document.getElementById('activeFilterChipText');
        if (activeCount > 0) {
            chipTextEl.textContent = matched.length + ' bidang · ' + activeCount + ' filter';
            chipEl.classList.add('visible');
        } else {
            chipEl.classList.remove('visible');
        }

        // Show/hide legend reset button
        var hasHidden = Object.keys(hidden).some(function (k) { return hidden[k]; });
        document.getElementById('legendResetBtn').style.display = hasHidden ? 'inline-block' : 'none';

        renderLegend();
        renderStatistics();
        state.page = 1;
        renderAttributeTable();
    }

    function populateFilterDropdowns() {
        function uniqueSorted(fn) {
            var seen = {};
            parcelFeatures.forEach(function (feat) {
                var v = fn(feat);
                if (v !== null && v !== undefined && v !== '') seen[v] = true;
            });
            return Object.keys(seen).sort();
        }

        function fillSelect(id, values, labelFn, placeholder) {
            var sel = document.getElementById(id);
            var prev = sel.value;
            sel.innerHTML = '<option value="">' + esc(placeholder) + '</option>';
            values.forEach(function (v) {
                var opt = document.createElement('option');
                opt.value = v;
                opt.textContent = labelFn ? labelFn(v) : v;
                sel.appendChild(opt);
            });
            if (prev && values.indexOf(prev) !== -1) sel.value = prev;
        }

        fillSelect('filterRwSelect', uniqueSorted(function (f) { return f.get('RW'); }), function (v) { return 'RW ' + v; }, 'Semua RW');
        updateRtOptions();
        fillSelect('filterUseSelect', uniqueSorted(function (f) { return f.get('Pengg_Umum'); }), cleanBracketLabel, 'Semua Penggunaan');
        fillSelect('filterStatusSelect', uniqueSorted(function (f) { return f.get('Pem_Tanah'); }), null, 'Semua Status');
        fillSelect('filterPenguasaanSelect', uniqueSorted(function (f) { return f.get('Penguasaan'); }), null, 'Semua Penguasaan');
        fillSelect('filterTerlantarSelect', uniqueSorted(function (f) { return f.get('Indi_Terla'); }), null, 'Semua Kondisi');
    }

    function updateRtOptions() {
        var rw = state.filters.rw;
        var seen = {};
        parcelFeatures.forEach(function (feat) {
            if (!rw || String(feat.get('RW')) === rw) {
                var rt = feat.get('RT');
                if (rt) seen[rt] = true;
            }
        });
        var values = Object.keys(seen).sort();
        var sel = document.getElementById('filterRtSelect');
        sel.innerHTML = '<option value="">Semua RT</option>';
        values.forEach(function (v) {
            var opt = document.createElement('option');
            opt.value = v;
            opt.textContent = 'RT ' + v;
            sel.appendChild(opt);
        });
        if (state.filters.rt && values.indexOf(state.filters.rt) !== -1) {
            sel.value = state.filters.rt;
        } else {
            state.filters.rt = '';
            sel.value = '';
        }
    }

    // ----------------------------------------------------------------------
    // 8. Interactive Legend Rendering
    // ----------------------------------------------------------------------
    function renderLegend() {
        var cfg = THEMES[state.thematicMode];
        var hidden = getHiddenMap(state.thematicMode);
        document.getElementById('legendSectionTitle').textContent = cfg.title;

        // Gather stats across all parcels matching non-legend filters (so user sees counts of muted classes too!)
        var stats = {};
        parcelFeatures.forEach(function (feat) {
            var k = cfg.getter(feat);
            if (!stats[k]) stats[k] = { count: 0, area: 0 };
            stats[k].count += 1;
            stats[k].area += feat.get('_area') || 0;
        });

        var keys = Object.keys(stats);
        if (cfg.order) {
            keys.sort(function (a, b) {
                var ia = cfg.order.indexOf(a);
                var ib = cfg.order.indexOf(b);
                if (ia === -1) ia = 999;
                if (ib === -1) ib = 999;
                return ia - ib;
            });
        } else {
            keys.sort(function (a, b) { return stats[b].count - stats[a].count; });
        }

        var listEl = document.getElementById('legendList');
        listEl.innerHTML = keys.map(function (k) {
            var isMuted = !!hidden[k];
            var color = getThemeColor(state.thematicMode, k);
            return (
                '<button type="button" class="legend-item' + (isMuted ? ' muted' : '') + '" data-cls="' + esc(k) + '" title="Klik untuk sembunyikan/tampilkan kelas ini">' +
                    '<span class="legend-swatch" style="background:' + esc(color) + '"></span>' +
                    '<span class="legend-label">' + esc(cfg.format(k)) + '</span>' +
                    '<span class="legend-stats">' +
                        '<span class="legend-count">' + stats[k].count + '</span>' +
                        '<span>' + formatNumberID(stats[k].area / 10000, 1) + ' ha</span>' +
                    '</span>' +
                '</button>'
            );
        }).join('');

        Array.prototype.forEach.call(listEl.querySelectorAll('.legend-item'), function (btn) {
            btn.addEventListener('click', function () {
                var cls = btn.getAttribute('data-cls');
                hidden[cls] = !hidden[cls];
                applyFilters();
            });
        });
    }

    // ----------------------------------------------------------------------
    // 9. Statistics & Interactive SVG Charts
    // ----------------------------------------------------------------------
    function renderStatistics() {
        var feats = state.filteredFeatures;
        var totalCount = feats.length;
        var totalArea = 0;
        var registeredCount = 0;
        var abandonedCount = 0;

        var byUse = {};
        var byRtrw = {};
        var byStatus = {};

        feats.forEach(function (f) {
            var a = f.get('_area') || 0;
            totalArea += a;
            if (f.get('Pem_Tanah') === 'Tanah Terdaftar') registeredCount++;
            if (f.get('Indi_Terla') === 'Terindikasi Terlantar') abandonedCount++;

            var use = f.get('Pengg_Umum') || 'Lainnya';
            if (!byUse[use]) byUse[use] = { count: 0, area: 0 };
            byUse[use].count++;
            byUse[use].area += a;

            var rtrw = f.get('_rtrw');
            if (!byRtrw[rtrw]) byRtrw[rtrw] = { count: 0, area: 0 };
            byRtrw[rtrw].count++;
            byRtrw[rtrw].area += a;

            var st = f.get('Pem_Tanah') || 'Tidak Diketahui';
            if (!byStatus[st]) byStatus[st] = { count: 0, area: 0 };
            byStatus[st].count++;
            byStatus[st].area += a;
        });

        document.getElementById('kpiCount').textContent = formatNumberID(totalCount, 0);
        document.getElementById('kpiArea').textContent = formatNumberID(totalArea / 10000, 2);
        document.getElementById('kpiRegistered').textContent = totalCount > 0
            ? formatNumberID((registeredCount / totalCount) * 100, 1) + '%'
            : '0%';
        document.getElementById('kpiAbandoned').textContent = formatNumberID(abandonedCount, 0);

        var useMetric = state.statMetric; // 'area' or 'count'
        var useEntries = Object.keys(byUse).map(function (k) {
            return {
                key: k,
                label: cleanBracketLabel(k),
                color: getThemeColor('Pengg_Umum', k),
                value: useMetric === 'area' ? byUse[k].area : byUse[k].count,
                count: byUse[k].count,
                area: byUse[k].area
            };
        }).sort(function (a, b) { return b.value - a.value; });

        var totalMetric = useMetric === 'area' ? totalArea : totalCount;

        // Donut SVG
        var donutWrap = document.getElementById('donutChartWrap');
        if (totalMetric <= 0) {
            donutWrap.innerHTML = '<span style="color:var(--text-muted); font-size:12px;">Tidak ada bidang sesuai filter</span>';
        } else {
            var size = 148;
            var stroke = 22;
            var r = (size - stroke) / 2;
            var cx = size / 2;
            var cy = size / 2;
            var circ = 2 * Math.PI * r;
            var offset = 0;

            var circles = useEntries.map(function (e) {
                var frac = e.value / totalMetric;
                var dash = Math.max(frac * circ - 1, 0);
                var seg = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + esc(e.color) + '" stroke-width="' + stroke + '" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" style="transition: stroke-dasharray 300ms ease;"><title>' + esc(e.label) + ': ' + (useMetric === 'area' ? formatAreaHa(e.area) : e.count + ' bidang') + '</title></circle>';
                offset += frac * circ;
                return seg;
            }).join('');

            donutWrap.innerHTML =
                '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Diagram donat distribusi penggunaan tanah">' +
                    '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#eef2f0" stroke-width="' + stroke + '"/>' +
                    circles +
                '</svg>' +
                '<div class="donut-center">' +
                    '<div class="donut-center-value">' + (useMetric === 'area' ? formatNumberID(totalArea / 10000, 1) : formatNumberID(totalCount, 0)) + '</div>' +
                    '<div class="donut-center-label">' + (useMetric === 'area' ? 'hektar' : 'bidang') + '</div>' +
                '</div>';
        }

        // Use Horizontal Bar Chart
        renderBarList('useBarChart', useEntries, totalMetric, function (e) {
            return useMetric === 'area'
                ? formatNumberID(e.area / 10000, 2) + ' ha (' + formatNumberID((e.area / (totalArea || 1)) * 100, 1) + '%)'
                : e.count + ' (' + formatNumberID((e.count / (totalCount || 1)) * 100, 1) + '%)';
        }, function (e) {
            state.filters.use = state.filters.use === e.key ? '' : e.key;
            document.getElementById('filterUseSelect').value = state.filters.use;
            applyFilters();
        });

        // RT/RW Bar Chart
        var rtrwOrder = ['RW 16 · RT 01', 'RW 16 · RT 02', 'RW 16 · RT 03', 'RW 17 · RT 04', 'RW 17 · RT 05', 'RW 17 · RT 06'];
        var rtrwEntries = rtrwOrder.filter(function (k) { return byRtrw[k]; }).map(function (k) {
            return {
                key: k,
                label: k,
                color: getThemeColor('RTRW', k),
                value: useMetric === 'area' ? byRtrw[k].area : byRtrw[k].count,
                count: byRtrw[k].count,
                area: byRtrw[k].area
            };
        });
        var rtrwMax = rtrwEntries.reduce(function (m, e) { return Math.max(m, e.value); }, 0) || 1;
        renderBarList('rtrwBarChart', rtrwEntries, rtrwMax, function (e) {
            return useMetric === 'area' ? formatAreaHa(e.area) : e.count + ' bidang';
        }, function (e) {
            var parts = e.key.match(/RW\s+(\d+).*RT\s+(\d+)/);
            if (!parts) return;
            if (state.filters.rw === parts[1] && state.filters.rt === parts[2]) {
                state.filters.rw = '';
                state.filters.rt = '';
            } else {
                state.filters.rw = parts[1];
                state.filters.rt = parts[2];
            }
            document.getElementById('filterRwSelect').value = state.filters.rw;
            updateRtOptions();
            document.getElementById('filterRtSelect').value = state.filters.rt;
            applyFilters();
        });

        // Status Pendaftaran Bar Chart
        var statusEntries = Object.keys(byStatus).map(function (k) {
            return {
                key: k,
                label: k,
                color: getThemeColor('Pem_Tanah', k),
                value: byStatus[k].count,
                count: byStatus[k].count,
                area: byStatus[k].area
            };
        }).sort(function (a, b) { return b.count - a.count; });

        renderBarList('statusBarChart', statusEntries, totalCount || 1, function (e) {
            return e.count + ' (' + formatNumberID((e.count / (totalCount || 1)) * 100, 1) + '%)';
        }, function (e) {
            state.filters.status = state.filters.status === e.key ? '' : e.key;
            document.getElementById('filterStatusSelect').value = state.filters.status;
            applyFilters();
        });
    }

    function renderBarList(elId, entries, maxVal, valFormatter, onClick) {
        var el = document.getElementById(elId);
        if (!entries.length) {
            el.innerHTML = '<div style="font-size:11.5px; color:var(--text-muted); padding:4px 0;">Tidak ada data.</div>';
            return;
        }
        el.innerHTML = entries.map(function (e, i) {
            var pct = Math.max(0, Math.min(100, (e.value / (maxVal || 1)) * 100));
            return (
                '<div class="bar-row" data-idx="' + i + '" title="Klik untuk filter: ' + esc(e.label) + '">' +
                    '<div class="bar-row-top">' +
                        '<div class="bar-label">' +
                            '<span class="result-dot" style="background:' + esc(e.color) + '"></span>' +
                            '<span>' + esc(e.label) + '</span>' +
                        '</div>' +
                        '<span class="bar-val">' + esc(valFormatter(e)) + '</span>' +
                    '</div>' +
                    '<div class="bar-track">' +
                        '<div class="bar-fill" style="width:' + pct.toFixed(1) + '%; background:' + esc(e.color) + '"></div>' +
                    '</div>' +
                '</div>'
            );
        }).join('');

        Array.prototype.forEach.call(el.querySelectorAll('.bar-row'), function (row) {
            row.addEventListener('click', function () {
                var idx = parseInt(row.getAttribute('data-idx'), 10);
                if (onClick && entries[idx]) onClick(entries[idx]);
            });
        });
    }

    // ----------------------------------------------------------------------
    // 10. Popup Detail Card & Parcel Selection
    // ----------------------------------------------------------------------
    function openParcelPopup(feature, coord) {
        selectSource.clear();
        selectSource.addFeature(feature);
        state.selectedFeature = feature;
        highlightSelectedTableRow();

        var geom = feature.getGeometry();
        var centerCoord = coord || ol.extent.getCenter(geom.getExtent());
        var lonLat = ol.proj.toLonLat(centerCoord);
        var useRaw = feature.get('Pengg_Umum') || 'Lainnya';
        var useColor = getThemeColor('Pengg_Umum', useRaw);
        var areaM2 = feature.get('_area') || 0;
        var nub = feature.get('NUB') || '-';
        var indi = feature.get('Indi_Terla') || '-';
        var isAbandoned = indi === 'Terindikasi Terlantar';
        var pemTanah = feature.get('Pem_Tanah') || '-';
        var isRegistered = pemTanah === 'Tanah Terdaftar';
        var gmapsUrl = 'https://www.google.com/maps?q=' + lonLat[1].toFixed(6) + ',' + lonLat[0].toFixed(6);

        popupContentEl.innerHTML =
            '<div class="popup-header">' +
                '<div class="popup-header-left">' +
                    '<div class="popup-cat-pill">' +
                        '<span class="popup-cat-dot" style="background:' + esc(useColor) + '"></span>' +
                        '<span>' + esc(cleanBracketLabel(useRaw)) + '</span>' +
                    '</div>' +
                    '<div class="popup-title-row">' +
                        '<h3 class="popup-nub">NUB ' + esc(nub) + '</h3>' +
                        '<button type="button" class="copy-mini-btn" id="popupCopyNub" title="Salin NUB" aria-label="Salin NUB">' +
                            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
                        '</button>' +
                    '</div>' +
                '</div>' +
                '<button type="button" class="popup-close-btn" id="popupCloseBtn" aria-label="Tutup popup">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
                '</button>' +
            '</div>' +
            '<div class="popup-metrics-strip">' +
                '<div class="popup-metric">' +
                    '<div class="popup-metric-val">' + esc(formatAreaM2(areaM2)) + '</div>' +
                    '<div class="popup-metric-label">Luas (~' + esc(formatAreaHa(areaM2)) + ')</div>' +
                '</div>' +
                '<div class="popup-metric">' +
                    '<div class="popup-metric-val">RW ' + esc(feature.get('RW') || '-') + ' / RT ' + esc(feature.get('RT') || '-') + '</div>' +
                    '<div class="popup-metric-label">Dusun Dowongan</div>' +
                '</div>' +
            '</div>' +
            '<div class="popup-body">' +
                '<dl class="popup-dl">' +
                    '<div class="popup-row"><dt class="popup-dt">Pemanfaatan Detail</dt><dd class="popup-dd">' + esc(formatDetailUsage(feature.get('Pema_Detai'))) + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Penguasaan</dt><dd class="popup-dd">' + esc(feature.get('Penguasaan') || '-') + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Status Tanah</dt><dd class="popup-dd"><span class="status-badge ' + (isRegistered ? 'ok' : 'neutral') + '">' + esc(pemTanah) + '</span></dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Indikasi Terlantar</dt><dd class="popup-dd"><span class="status-badge ' + (isAbandoned ? 'warn' : 'ok') + '">' + esc(indi) + '</span></dd></div>' +
                '</dl>' +
            '</div>' +
            '<div class="popup-actions">' +
                '<button type="button" class="popup-action-btn primary" id="popupZoomBtn">Zoom Dekat</button>' +
                '<button type="button" class="popup-action-btn" id="popupCopyCoordBtn">Koordinat</button>' +
                '<a class="popup-action-btn" href="' + esc(gmapsUrl) + '" target="_blank" rel="noopener">Maps ↗</a>' +
            '</div>';

        popupEl.style.display = 'block';
        popupOverlay.setPosition(centerCoord);

        document.getElementById('popupCloseBtn').addEventListener('click', closePopup);
        document.getElementById('popupCopyNub').addEventListener('click', function () {
            copyText(String(nub), 'Kode NUB');
        });
        document.getElementById('popupCopyCoordBtn').addEventListener('click', function () {
            copyText(lonLat[1].toFixed(6) + ', ' + lonLat[0].toFixed(6), 'Koordinat');
        });
        document.getElementById('popupZoomBtn').addEventListener('click', function () {
            map.getView().fit(geom.getExtent(), {
                padding: [100, 100, 100, 100],
                maxZoom: 20,
                duration: 450
            });
        });
    }

    function openBoundaryPopup(feature, coord) {
        selectSource.clear();
        selectSource.addFeature(feature);
        state.selectedFeature = feature;
        var luas = feature.get('LUASWH') || feature.get('LUAS') || 0;

        popupContentEl.innerHTML =
            '<div class="popup-header">' +
                '<div class="popup-header-left">' +
                    '<div class="popup-cat-pill">' +
                        '<span class="popup-cat-dot" style="background:#f59e0b"></span>' +
                        '<span>Batas Administrasi</span>' +
                    '</div>' +
                    '<h3 class="popup-nub" style="font-family:var(--font-sans);">' + esc(feature.get('NAMOBJ') || '-') + '</h3>' +
                '</div>' +
                '<button type="button" class="popup-close-btn" id="popupCloseBtn" aria-label="Tutup popup">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
                '</button>' +
            '</div>' +
            '<div class="popup-body">' +
                '<dl class="popup-dl">' +
                    '<div class="popup-row"><dt class="popup-dt">Kapanewon / Kec.</dt><dd class="popup-dd">' + esc(feature.get('WADMKC') || '-') + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Kabupaten</dt><dd class="popup-dd">' + esc(feature.get('WADMKK') || '-') + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Provinsi</dt><dd class="popup-dd">' + esc(feature.get('WADMPR') || '-') + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Kode Wilayah</dt><dd class="popup-dd" style="font-family:var(--font-mono);">' + esc(feature.get('KDEPUM') || '-') + '</dd></div>' +
                    '<div class="popup-row"><dt class="popup-dt">Luas Wilayah</dt><dd class="popup-dd" style="font-family:var(--font-mono);">' + formatNumberID(luas, 2) + ' ha</dd></div>' +
                '</dl>' +
            '</div>';

        popupEl.style.display = 'block';
        popupOverlay.setPosition(coord);
        document.getElementById('popupCloseBtn').addEventListener('click', closePopup);
    }

    function zoomToParcel(feature) {
        if (!feature.get('_visible')) {
            showToast('Bidang sedang tersembunyi oleh filter aktif', 'error');
            return;
        }
        var ext = feature.getGeometry().getExtent();
        var center = ol.extent.getCenter(ext);
        map.getView().fit(ext, {
            padding: [110, 90, state.drawerOpen ? 340 : 120, (window.innerWidth > 680 && !sidebarEl.classList.contains('collapsed')) ? 410 : 80],
            maxZoom: 19,
            duration: 450
        });
        setTimeout(function () {
            openParcelPopup(feature, center);
        }, 200);
    }

    // ----------------------------------------------------------------------
    // 11. Map Pointer Events (Click, Hover, Live Coordinates)
    // ----------------------------------------------------------------------
    map.on('singleclick', function (evt) {
        if (state.activeTool === 'line' || state.activeTool === 'area') return;

        if (state.activeTool === 'pin') {
            var pin = new ol.Feature(new ol.geom.Point(evt.coordinate));
            pinSource.addFeature(pin);
            var ll = ol.proj.toLonLat(evt.coordinate);
            copyText(ll[1].toFixed(6) + ', ' + ll[0].toFixed(6), 'Pin koordinat');
            return;
        }

        var hitParcel = null;
        var hitBoundary = null;

        map.forEachFeatureAtPixel(evt.pixel, function (feat, layer) {
            if (layer === parcelLayer && feat.get('_visible') && !hitParcel) {
                hitParcel = feat;
            } else if (layer === boundaryLayer && !hitBoundary) {
                hitBoundary = feat;
            }
        });

        if (hitParcel) {
            openParcelPopup(hitParcel, evt.coordinate);
        } else if (hitBoundary) {
            openBoundaryPopup(hitBoundary, evt.coordinate);
        } else {
            closePopup();
        }
    });

    map.on('pointermove', function (evt) {
        // Always update coordinates bar
        var lonLat = ol.proj.toLonLat(evt.coordinate);
        var coordEl = document.getElementById('coordText');
        coordEl.textContent = state.coordDMS
            ? toDMS(lonLat[1], true) + ' ' + toDMS(lonLat[0], false)
            : lonLat[1].toFixed(5) + ', ' + lonLat[0].toFixed(5);

        if (evt.dragging || state.activeTool) {
            hoverTooltipEl.classList.remove('visible');
            return;
        }

        var hit = null;
        map.forEachFeatureAtPixel(evt.pixel, function (feat, layer) {
            if (layer === parcelLayer && feat.get('_visible') && !hit) hit = feat;
        });

        map.getViewport().style.cursor = hit ? 'pointer' : '';

        var parcelTag = document.getElementById('cursorParcelTag');
        var parcelSep = document.getElementById('cursorParcelSep');

        if (hit !== state.hoveredFeature) {
            hoverSource.clear();
            if (hit) hoverSource.addFeature(hit);
            state.hoveredFeature = hit;
        }

        if (hit) {
            parcelTag.textContent = 'NUB ' + hit.get('NUB');
            parcelTag.classList.add('visible');
            parcelSep.style.display = 'inline-block';

            if (state.hoverMode) {
                var useRaw = hit.get('Pengg_Umum') || 'Lainnya';
                var col = getThemeColor('Pengg_Umum', useRaw);
                hoverTooltipEl.innerHTML =
                    '<div class="hover-tooltip-head">' +
                        '<span class="result-dot" style="background:' + esc(col) + '; width:8px; height:8px;"></span>' +
                        '<span>NUB ' + esc(hit.get('NUB')) + '</span>' +
                    '</div>' +
                    '<div class="hover-tooltip-sub">' +
                        esc(cleanBracketLabel(useRaw)) + ' · RW ' + esc(hit.get('RW')) + '/RT ' + esc(hit.get('RT')) + ' · ' + esc(formatAreaM2(hit.get('_area') || 0)) +
                    '</div>';
                hoverTooltipEl.style.left = evt.pixel[0] + 'px';
                hoverTooltipEl.style.top = evt.pixel[1] + 'px';
                hoverTooltipEl.classList.add('visible');
            }
        } else {
            parcelTag.classList.remove('visible');
            parcelSep.style.display = 'none';
            hoverTooltipEl.classList.remove('visible');
        }
    });

    map.getViewport().addEventListener('mouseleave', function () {
        hoverTooltipEl.classList.remove('visible');
        hoverSource.clear();
        state.hoveredFeature = null;
    });

    map.getView().on('change:resolution', function () {
        var z = map.getView().getZoom();
        document.getElementById('zoomLevelText').textContent = 'Z' + Math.round(z);
    });

    map.getView().on('change:rotation', function () {
        var rot = map.getView().getRotation() || 0;
        document.getElementById('compassNeedle').style.transform = 'rotate(' + rot + 'rad)';
    });

    // ----------------------------------------------------------------------
    // 12. Measurement & Pin Tools
    // ----------------------------------------------------------------------
    var drawInteraction = null;
    var measureOverlays = [];
    var currentMeasureEl = null;
    var currentMeasureOverlay = null;
    var sketchListener = null;

    function setActiveTool(tool) {
        if (drawInteraction) {
            map.removeInteraction(drawInteraction);
            drawInteraction = null;
        }
        if (sketchListener) {
            ol.Observable.unByKey(sketchListener);
            sketchListener = null;
        }
        if (currentMeasureOverlay) {
            map.removeOverlay(currentMeasureOverlay);
            currentMeasureOverlay = null;
            currentMeasureEl = null;
        }

        // Toggle off if clicking same tool
        state.activeTool = state.activeTool === tool ? null : tool;

        document.getElementById('measureLineBtn').classList.toggle('active', state.activeTool === 'line');
        document.getElementById('measureAreaBtn').classList.toggle('active', state.activeTool === 'area');
        document.getElementById('pinMarkerBtn').classList.toggle('active', state.activeTool === 'pin');

        if (!state.activeTool) {
            modeBannerEl.classList.remove('visible');
            map.getViewport().style.cursor = '';
            return;
        }

        hoverTooltipEl.classList.remove('visible');
        closePopup();

        if (state.activeTool === 'pin') {
            modeBannerTextEl.innerHTML = 'Mode Pin: klik peta untuk menandai & menyalin koordinat';
            modeBannerEl.classList.add('visible');
            map.getViewport().style.cursor = 'crosshair';
            return;
        }

        var isArea = state.activeTool === 'area';
        modeBannerTextEl.innerHTML = isArea
            ? 'Ukur Luas: klik titik poligon, klik ganda untuk selesai'
            : 'Ukur Jarak: klik titik garis, klik ganda untuk selesai';
        modeBannerEl.classList.add('visible');
        map.getViewport().style.cursor = 'crosshair';

        drawInteraction = new ol.interaction.Draw({
            source: measureSource,
            type: isArea ? 'Polygon' : 'LineString'
        });

        drawInteraction.on('drawstart', function (evt) {
            currentMeasureEl = document.createElement('div');
            currentMeasureEl.className = 'ol-tooltip ol-tooltip-measure';
            currentMeasureOverlay = new ol.Overlay({
                element: currentMeasureEl,
                offset: [0, -14],
                positioning: 'bottom-center',
                stopEvent: false
            });
            map.addOverlay(currentMeasureOverlay);

            sketchListener = evt.feature.getGeometry().on('change', function (e) {
                var geom = e.target;
                var output = '';
                var tooltipCoord;
                if (geom instanceof ol.geom.Polygon) {
                    var a = ol.sphere.getArea(geom, { projection: 'EPSG:3857' });
                    output = a >= 10000 ? formatAreaHa(a) + ' (' + formatAreaM2(a) + ')' : formatAreaM2(a);
                    tooltipCoord = geom.getInteriorPoint().getCoordinates();
                } else {
                    output = formatLength(ol.sphere.getLength(geom, { projection: 'EPSG:3857' }));
                    tooltipCoord = geom.getLastCoordinate();
                }
                currentMeasureEl.textContent = output;
                currentMeasureOverlay.setPosition(tooltipCoord);
            });
        });

        drawInteraction.on('drawend', function () {
            if (currentMeasureEl && currentMeasureOverlay) {
                currentMeasureEl.className = 'ol-tooltip ol-tooltip-static';
                currentMeasureOverlay.setOffset([0, -10]);
                measureOverlays.push(currentMeasureOverlay);
            }
            if (sketchListener) {
                ol.Observable.unByKey(sketchListener);
                sketchListener = null;
            }
            currentMeasureEl = null;
            currentMeasureOverlay = null;
        });

        map.addInteraction(drawInteraction);
    }

    function clearMeasurementsAndPins() {
        measureSource.clear();
        pinSource.clear();
        measureOverlays.forEach(function (ov) { map.removeOverlay(ov); });
        measureOverlays = [];
        if (currentMeasureOverlay) {
            map.removeOverlay(currentMeasureOverlay);
            currentMeasureOverlay = null;
        }
        showToast('Pengukuran & pin berhasil dihapus');
    }

    // ----------------------------------------------------------------------
    // 13. Quick Global Search
    // ----------------------------------------------------------------------
    var quickInput = document.getElementById('quickSearchInput');
    var quickClear = document.getElementById('quickSearchClear');
    var quickResults = document.getElementById('quickSearchResults');

    function runQuickSearch() {
        var q = quickInput.value.trim().toLowerCase();
        quickClear.classList.toggle('visible', q.length > 0);
        if (!q) {
            quickResults.classList.remove('open');
            quickResults.innerHTML = '';
            return;
        }

        var matchedParcels = [];
        for (var i = 0; i < parcelFeatures.length && matchedParcels.length < 12; i++) {
            var f = parcelFeatures[i];
            var hay = [
                f.get('NUB'),
                f.get('Pengg_Umum'),
                f.get('Pema_Detai'),
                'rw ' + f.get('RW'),
                'rt ' + f.get('RT'),
                f.get('_rtrw'),
                f.get('Penguasaan'),
                f.get('Pem_Tanah')
            ].join(' ').toLowerCase();
            if (hay.indexOf(q) !== -1) matchedParcels.push(f);
        }

        var matchedDesa = [];
        for (var j = 0; j < boundaryFeatures.length && matchedDesa.length < 5; j++) {
            var bf = boundaryFeatures[j];
            var bHay = ((bf.get('NAMOBJ') || '') + ' ' + (bf.get('WADMKC') || '')).toLowerCase();
            if (bHay.indexOf(q) !== -1) matchedDesa.push(bf);
        }

        var html = '';
        if (matchedParcels.length) {
            html += '<div class="search-result-group-label">Bidang Tanah Dowongan</div>';
            html += matchedParcels.map(function (f) {
                var col = getThemeColor('Pengg_Umum', f.get('Pengg_Umum'));
                return (
                    '<button type="button" class="search-result-item" data-type="parcel" data-id="' + f.get('_id') + '">' +
                        '<span class="result-dot" style="background:' + esc(col) + '"></span>' +
                        '<div class="result-main">' +
                            '<span class="result-title mono">NUB ' + esc(f.get('NUB')) + '</span>' +
                            '<span class="result-meta">' + esc(cleanBracketLabel(f.get('Pengg_Umum'))) + ' · ' + esc(f.get('_rtrw')) + '</span>' +
                        '</div>' +
                        '<span class="result-badge">' + esc(formatAreaM2(f.get('_area') || 0)) + '</span>' +
                    '</button>'
                );
            }).join('');
        }

        if (matchedDesa.length) {
            html += '<div class="search-result-group-label">Kalurahan / Desa (Sleman)</div>';
            html += matchedDesa.map(function (bf, idx) {
                return (
                    '<button type="button" class="search-result-item" data-type="desa" data-idx="' + boundaryFeatures.indexOf(bf) + '">' +
                        '<span class="result-dot" style="background:#f59e0b"></span>' +
                        '<div class="result-main">' +
                            '<span class="result-title">' + esc(bf.get('NAMOBJ')) + '</span>' +
                            '<span class="result-meta">Kapanewon ' + esc(bf.get('WADMKC') || '-') + '</span>' +
                        '</div>' +
                    '</button>'
                );
            }).join('');
        }

        if (!html) {
            html = '<div class="search-empty">Tidak ditemukan hasil untuk "' + esc(quickInput.value) + '"</div>';
        }

        quickResults.innerHTML = html;
        quickResults.classList.add('open');

        Array.prototype.forEach.call(quickResults.querySelectorAll('.search-result-item'), function (item) {
            item.addEventListener('click', function () {
                var type = item.getAttribute('data-type');
                quickResults.classList.remove('open');
                if (type === 'parcel') {
                    var id = parseInt(item.getAttribute('data-id'), 10);
                    var feat = parcelFeatures[id];
                    if (feat) zoomToParcel(feat);
                } else {
                    var bIdx = parseInt(item.getAttribute('data-idx'), 10);
                    var bFeat = boundaryFeatures[bIdx];
                    if (bFeat) {
                        var ext = bFeat.getGeometry().getExtent();
                        map.getView().fit(ext, { padding: [80, 80, 80, 80], duration: 500 });
                        openBoundaryPopup(bFeat, ol.extent.getCenter(ext));
                    }
                }
            });
        });
    }

    quickInput.addEventListener('input', runQuickSearch);
    quickInput.addEventListener('focus', function () {
        if (quickInput.value.trim()) quickResults.classList.add('open');
    });
    quickClear.addEventListener('click', function () {
        quickInput.value = '';
        runQuickSearch();
        quickInput.focus();
    });
    document.addEventListener('click', function (evt) {
        if (!evt.target.closest('.quick-search')) {
            quickResults.classList.remove('open');
        }
        if (!evt.target.closest('.basemap-wrap')) {
            basemapPopover.classList.remove('open');
            basemapBtn.setAttribute('aria-expanded', 'false');
        }
    });

    // ----------------------------------------------------------------------
    // 14. Basemap Switcher
    // ----------------------------------------------------------------------
    var basemapBtn = document.getElementById('basemapBtn');
    var basemapPopover = document.getElementById('basemapPopover');
    var basemapGrid = document.getElementById('basemapGrid');

    function renderBasemapOptions() {
        basemapGrid.innerHTML = BASEMAPS.map(function (bm) {
            return (
                '<button type="button" class="basemap-option' + (bm.id === state.activeBasemap ? ' active' : '') + '" data-bm="' + bm.id + '">' +
                    '<span class="bm-preview ' + bm.previewClass + '"></span>' +
                    '<div>' +
                        '<div class="bm-label">' + esc(bm.name) + '</div>' +
                        '<div class="bm-sub">' + esc(bm.sub) + '</div>' +
                    '</div>' +
                '</button>'
            );
        }).join('');

        Array.prototype.forEach.call(basemapGrid.querySelectorAll('.basemap-option'), function (btn) {
            btn.addEventListener('click', function () {
                var id = btn.getAttribute('data-bm');
                state.activeBasemap = id;
                BASEMAPS.forEach(function (bm) {
                    basemapLayers[bm.id].setVisible(bm.id === id);
                    if (bm.id === id) {
                        document.getElementById('basemapBtnLabel').textContent = bm.name;
                        document.getElementById('basemapBtnThumb').className = 'basemap-btn-thumb bm-preview ' + bm.previewClass;
                    }
                });
                boundaryLayer.changed();
                renderBasemapOptions();
                basemapPopover.classList.remove('open');
                basemapBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    renderBasemapOptions();
    basemapBtn.addEventListener('click', function () {
        var open = basemapPopover.classList.toggle('open');
        basemapBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // ----------------------------------------------------------------------
    // 15. Slide-Up Attribute Table Drawer
    // ----------------------------------------------------------------------
    function getTableRows() {
        var q = state.drawerSearch.trim().toLowerCase();
        var rows = state.filteredFeatures.filter(function (f) {
            if (!q) return true;
            var s = [
                f.get('NUB'), f.get('RW'), f.get('RT'),
                f.get('Pengg_Umum'), f.get('Pema_Detai'),
                f.get('Penguasaan'), f.get('Pem_Tanah'), f.get('Indi_Terla')
            ].join(' ').toLowerCase();
            return s.indexOf(q) !== -1;
        });

        var key = state.sortKey;
        var dir = state.sortDir === 'asc' ? 1 : -1;
        rows.sort(function (a, b) {
            var va = a.get(key);
            var vb = b.get(key);
            if (key === '_area') return ((va || 0) - (vb || 0)) * dir;
            return String(va || '').localeCompare(String(vb || ''), 'id') * dir;
        });
        return rows;
    }

    function renderAttributeTable() {
        var rows = getTableRows();
        var total = rows.length;
        var maxPage = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.page > maxPage) state.page = maxPage;

        var start = (state.page - 1) * state.pageSize;
        var slice = rows.slice(start, start + state.pageSize);

        document.getElementById('drawerCountPill').textContent = total + ' bidang';
        document.getElementById('drawerPageInfo').textContent = total
            ? 'Menampilkan ' + (start + 1) + '–' + (start + slice.length) + ' dari ' + total
            : 'Tidak ada data';
        document.getElementById('pageNumLabel').textContent = state.page + ' / ' + maxPage;
        document.getElementById('prevPageBtn').disabled = state.page <= 1;
        document.getElementById('nextPageBtn').disabled = state.page >= maxPage;

        var tbody = document.getElementById('attrTableBody');
        var selId = state.selectedFeature ? state.selectedFeature.get('_id') : -1;

        tbody.innerHTML = slice.map(function (f) {
            var useRaw = f.get('Pengg_Umum') || 'Lainnya';
            var col = getThemeColor('Pengg_Umum', useRaw);
            var indi = f.get('Indi_Terla') || '-';
            var isAband = indi === 'Terindikasi Terlantar';
            return (
                '<tr data-id="' + f.get('_id') + '"' + (f.get('_id') === selId ? ' class="selected"' : '') + '>' +
                    '<td class="cell-mono" style="font-weight:600;">' + esc(f.get('NUB')) + '</td>' +
                    '<td class="cell-mono">' + esc(f.get('RW')) + '</td>' +
                    '<td class="cell-mono">' + esc(f.get('RT')) + '</td>' +
                    '<td><span class="cell-cat"><span class="cell-swatch" style="background:' + esc(col) + '"></span>' + esc(cleanBracketLabel(useRaw)) + '</span></td>' +
                    '<td>' + esc(formatDetailUsage(f.get('Pema_Detai'))) + '</td>' +
                    '<td>' + esc(f.get('Penguasaan') || '-') + '</td>' +
                    '<td>' + esc(f.get('Pem_Tanah') || '-') + '</td>' +
                    '<td><span class="status-badge ' + (isAband ? 'warn' : 'ok') + '">' + esc(indi) + '</span></td>' +
                    '<td class="cell-mono">' + formatNumberID(f.get('_area') || 0, 0) + '</td>' +
                '</tr>'
            );
        }).join('');

        Array.prototype.forEach.call(tbody.querySelectorAll('tr'), function (tr) {
            tr.addEventListener('click', function () {
                var id = parseInt(tr.getAttribute('data-id'), 10);
                var feat = parcelFeatures[id];
                if (feat) zoomToParcel(feat);
            });
        });

        // Update sort arrows
        Array.prototype.forEach.call(document.querySelectorAll('#attrTableHead th'), function (th) {
            var k = th.getAttribute('data-sort');
            var active = k === state.sortKey;
            th.classList.toggle('sorted', active);
            var arrow = th.querySelector('.sort-arrow');
            if (arrow) arrow.textContent = active ? (state.sortDir === 'asc' ? '▲' : '▼') : '▲▼';
        });
    }

    function highlightSelectedTableRow() {
        var selId = state.selectedFeature ? state.selectedFeature.get('_id') : -1;
        Array.prototype.forEach.call(document.querySelectorAll('#attrTableBody tr'), function (tr) {
            tr.classList.toggle('selected', parseInt(tr.getAttribute('data-id'), 10) === selId);
        });
    }

    function toggleDrawer(force) {
        state.drawerOpen = typeof force === 'boolean' ? force : !state.drawerOpen;
        appShell.classList.toggle('drawer-open', state.drawerOpen);
        document.getElementById('tableDrawer').setAttribute('aria-hidden', state.drawerOpen ? 'false' : 'true');
        document.getElementById('tableDrawerBtn').classList.toggle('active', state.drawerOpen);
        if (state.drawerOpen) renderAttributeTable();
        setTimeout(function () { map.updateSize(); }, 280);
    }

    // ----------------------------------------------------------------------
    // 16. Export Helpers (CSV & GeoJSON)
    // ----------------------------------------------------------------------
    function downloadFile(content, filename, mime) {
        var blob = new Blob([content], { type: mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function exportCSV() {
        var feats = state.filteredFeatures;
        var cols = ['NUB', 'RW', 'RT', 'Pengg_Umum', 'Pema_Detai', 'Penguasaan', 'Pem_Tanah', 'Indi_Terla', 'Luas_m2'];
        var lines = [cols.join(',')];
        feats.forEach(function (f) {
            var row = cols.map(function (c) {
                var val = c === 'Luas_m2' ? Math.round(f.get('_area') || 0) : (f.get(c) || '');
                return '"' + String(val).replace(/"/g, '""') + '"';
            });
            lines.push(row.join(','));
        });
        downloadFile('\uFEFF' + lines.join('\r\n'), 'penggunaan-tanah-dowongan.csv', 'text/csv;charset=utf-8;');
        showToast('Berhasil mengunduh CSV (' + feats.length + ' bidang)', 'success');
    }

    function exportGeoJSON() {
        var feats = state.filteredFeatures;
        var writer = new ol.format.GeoJSON();
        var cleanFeats = feats.map(function (f) {
            var clone = f.clone();
            clone.set('Luas_m2', Math.round(f.get('_area') || 0));
            clone.unset('_id');
            clone.unset('_area');
            clone.unset('_rtrw');
            clone.unset('_visible');
            return clone;
        });
        var jsonStr = writer.writeFeatures(cleanFeats, {
            featureProjection: 'EPSG:3857',
            dataProjection: 'EPSG:4326'
        });
        downloadFile(jsonStr, 'penggunaan-tanah-dowongan.geojson', 'application/geo+json;charset=utf-8;');
        showToast('Berhasil mengunduh GeoJSON (' + feats.length + ' bidang)', 'success');
    }

    // ----------------------------------------------------------------------
    // 17. Geolocation Tool
    // ----------------------------------------------------------------------
    var geolocation = new ol.Geolocation({
        trackingOptions: { enableHighAccuracy: true },
        projection: map.getView().getProjection()
    });

    geolocation.on('change:position', function () {
        var coords = geolocation.getPosition();
        if (!coords) return;
        geoSource.clear();
        var acc = geolocation.getAccuracyGeometry();
        if (acc) {
            var accFeat = new ol.Feature(acc);
            accFeat.setStyle(new ol.style.Style({
                fill: new ol.style.Fill({ color: 'rgba(37, 99, 235, 0.14)' }),
                stroke: new ol.style.Stroke({ color: 'rgba(37, 99, 235, 0.5)', width: 1.5 })
            }));
            geoSource.addFeature(accFeat);
        }
        var posFeat = new ol.Feature(new ol.geom.Point(coords));
        posFeat.setStyle(new ol.style.Style({
            image: new ol.style.Circle({
                radius: 7,
                fill: new ol.style.Fill({ color: '#2563eb' }),
                stroke: new ol.style.Stroke({ color: '#fff', width: 2.5 })
            })
        }));
        geoSource.addFeature(posFeat);
        map.getView().animate({ center: coords, zoom: 17, duration: 500 });
        geolocation.setTracking(false);
        document.getElementById('locateBtn').classList.remove('active');
        showToast('Lokasi Anda berhasil ditemukan', 'success');
    });

    geolocation.on('error', function () {
        geolocation.setTracking(false);
        document.getElementById('locateBtn').classList.remove('active');
        showToast('Izin lokasi ditolak atau GPS tidak tersedia', 'error');
    });

    // ----------------------------------------------------------------------
    // 18. Wire Up All UI Controls & Keyboard Shortcuts
    // ----------------------------------------------------------------------
    // Sidebar toggle
    sidebarToggleBtn.addEventListener('click', function () {
        var collapsed = sidebarEl.classList.toggle('collapsed');
        sidebarToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    });

    // Sidebar tabs
    Array.prototype.forEach.call(document.querySelectorAll('.sidebar-tab'), function (tabBtn) {
        tabBtn.addEventListener('click', function () {
            var targetId = tabBtn.getAttribute('data-tab');
            Array.prototype.forEach.call(document.querySelectorAll('.sidebar-tab'), function (b) {
                var active = b === tabBtn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-selected', active ? 'true' : 'false');
            });
            Array.prototype.forEach.call(document.querySelectorAll('.tab-panel'), function (p) {
                p.classList.toggle('active', p.id === targetId);
            });
        });
    });

    // Thematic mode switcher
    document.getElementById('thematicModeSelect').addEventListener('change', function (e) {
        state.thematicMode = e.target.value;
        parcelStyleCache = {};
        applyFilters();
    });

    // Legend reset
    document.getElementById('legendResetBtn').addEventListener('click', function () {
        state.hiddenClasses[state.thematicMode] = {};
        applyFilters();
    });

    // Layer controls
    document.getElementById('toggleParcelLayer').addEventListener('change', function (e) {
        parcelLayer.setVisible(e.target.checked);
    });
    document.getElementById('opacityParcelLayer').addEventListener('input', function (e) {
        var val = parseInt(e.target.value, 10);
        document.getElementById('opacityParcelVal').textContent = val + '%';
        parcelLayer.setOpacity(val / 100);
    });
    document.getElementById('toggleParcelLabels').addEventListener('change', function (e) {
        state.showParcelLabels = e.target.checked;
        parcelLayer.changed();
        if (e.target.checked && map.getView().getZoom() < 18) {
            showToast('Perbesar peta (zoom ≥ 18) untuk melihat label NUB');
        }
    });
    document.getElementById('toggleBoundaryLayer').addEventListener('change', function (e) {
        boundaryLayer.setVisible(e.target.checked);
    });
    document.getElementById('opacityBoundaryLayer').addEventListener('input', function (e) {
        var val = parseInt(e.target.value, 10);
        document.getElementById('opacityBoundaryVal').textContent = val + '%';
        boundaryLayer.setOpacity(val / 100);
    });
    document.getElementById('toggleBoundaryLabels').addEventListener('change', function (e) {
        state.showBoundaryLabels = e.target.checked;
        boundaryLayer.changed();
    });

    // Filters
    function resetAllFilters() {
        state.filters = { nub: '', rw: '', rt: '', use: '', status: '', penguasaan: '', terlantar: '' };
        state.hiddenClasses = {};
        document.getElementById('filterNubInput').value = '';
        document.getElementById('filterRwSelect').value = '';
        updateRtOptions();
        document.getElementById('filterUseSelect').value = '';
        document.getElementById('filterStatusSelect').value = '';
        document.getElementById('filterPenguasaanSelect').value = '';
        document.getElementById('filterTerlantarSelect').value = '';
        applyFilters();
        showToast('Semua filter direset');
    }

    document.getElementById('filterNubInput').addEventListener('input', function (e) {
        state.filters.nub = e.target.value;
        applyFilters();
    });
    document.getElementById('filterRwSelect').addEventListener('change', function (e) {
        state.filters.rw = e.target.value;
        updateRtOptions();
        applyFilters();
    });
    document.getElementById('filterRtSelect').addEventListener('change', function (e) {
        state.filters.rt = e.target.value;
        applyFilters();
    });
    document.getElementById('filterUseSelect').addEventListener('change', function (e) {
        state.filters.use = e.target.value;
        applyFilters();
    });
    document.getElementById('filterStatusSelect').addEventListener('change', function (e) {
        state.filters.status = e.target.value;
        applyFilters();
    });
    document.getElementById('filterPenguasaanSelect').addEventListener('change', function (e) {
        state.filters.penguasaan = e.target.value;
        applyFilters();
    });
    document.getElementById('filterTerlantarSelect').addEventListener('change', function (e) {
        state.filters.terlantar = e.target.value;
        applyFilters();
    });

    document.getElementById('zoomFilteredBtn').addEventListener('click', function () {
        if (!state.filteredFeatures.length) {
            showToast('Tidak ada bidang yang cocok dengan filter', 'error');
            return;
        }
        var ext = ol.extent.createEmpty();
        state.filteredFeatures.forEach(function (f) {
            ol.extent.extend(ext, f.getGeometry().getExtent());
        });
        if (!ol.extent.isEmpty(ext)) {
            map.getView().fit(ext, {
                padding: [90, 80, state.drawerOpen ? 330 : 80, (window.innerWidth > 680 && !sidebarEl.classList.contains('collapsed')) ? 400 : 60],
                maxZoom: 19,
                duration: 450
            });
        }
    });

    document.getElementById('resetFilterBtn').addEventListener('click', resetAllFilters);
    document.getElementById('activeFilterChipReset').addEventListener('click', resetAllFilters);
    document.getElementById('exportCsvBtn').addEventListener('click', exportCSV);
    document.getElementById('exportGeoJsonBtn').addEventListener('click', exportGeoJSON);

    // Statistics metric toggle
    document.getElementById('metricAreaBtn').addEventListener('click', function () {
        state.statMetric = 'area';
        this.classList.add('active');
        document.getElementById('metricCountBtn').classList.remove('active');
        renderStatistics();
    });
    document.getElementById('metricCountBtn').addEventListener('click', function () {
        state.statMetric = 'count';
        this.classList.add('active');
        document.getElementById('metricAreaBtn').classList.remove('active');
        renderStatistics();
    });

    // Right Dock Tools
    document.getElementById('zoomInBtn').addEventListener('click', function () {
        map.getView().animate({ zoom: map.getView().getZoom() + 1, duration: 200 });
    });
    document.getElementById('zoomOutBtn').addEventListener('click', function () {
        map.getView().animate({ zoom: map.getView().getZoom() - 1, duration: 200 });
    });
    document.getElementById('homeBtn').addEventListener('click', function () {
        fitDowongan(true);
    });
    document.getElementById('extentSlemanBtn').addEventListener('click', function () {
        map.getView().fit(slemanExtent, {
            padding: [70, 70, 70, (window.innerWidth > 680 && !sidebarEl.classList.contains('collapsed')) ? 400 : 60],
            duration: 500
        });
    });
    document.getElementById('locateBtn').addEventListener('click', function () {
        this.classList.add('active');
        geolocation.setTracking(true);
    });
    document.getElementById('measureLineBtn').addEventListener('click', function () { setActiveTool('line'); });
    document.getElementById('measureAreaBtn').addEventListener('click', function () { setActiveTool('area'); });
    document.getElementById('pinMarkerBtn').addEventListener('click', function () { setActiveTool('pin'); });
    document.getElementById('clearMeasureBtn').addEventListener('click', clearMeasurementsAndPins);
    modeBannerCancelBtn.addEventListener('click', function () { setActiveTool(null); });

    document.getElementById('hoverModeBtn').addEventListener('click', function () {
        state.hoverMode = !state.hoverMode;
        this.classList.toggle('active', state.hoverMode);
        this.setAttribute('data-tooltip', state.hoverMode ? 'Tooltip Hover: Aktif' : 'Tooltip Hover: Nonaktif');
        if (!state.hoverMode) hoverTooltipEl.classList.remove('visible');
        showToast(state.hoverMode ? 'Tooltip hover diaktifkan' : 'Tooltip hover dinonaktifkan');
    });

    document.getElementById('tableDrawerBtn').addEventListener('click', function () { toggleDrawer(); });
    document.getElementById('drawerCloseBtn').addEventListener('click', function () { toggleDrawer(false); });
    document.getElementById('drawerExportCsvBtn').addEventListener('click', exportCSV);
    document.getElementById('drawerSearchInput').addEventListener('input', function (e) {
        state.drawerSearch = e.target.value;
        state.page = 1;
        renderAttributeTable();
    });
    document.getElementById('prevPageBtn').addEventListener('click', function () {
        if (state.page > 1) { state.page--; renderAttributeTable(); }
    });
    document.getElementById('nextPageBtn').addEventListener('click', function () {
        state.page++;
        renderAttributeTable();
    });
    Array.prototype.forEach.call(document.querySelectorAll('#attrTableHead th'), function (th) {
        th.addEventListener('click', function () {
            var key = th.getAttribute('data-sort');
            if (state.sortKey === key) {
                state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
            } else {
                state.sortKey = key;
                state.sortDir = key === '_area' ? 'desc' : 'asc';
            }
            renderAttributeTable();
        });
    });

    document.getElementById('printMapBtn').addEventListener('click', function () {
        printDateEl.textContent = new Date().toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
        window.print();
    });

    document.getElementById('fullscreenBtn').addEventListener('click', function () {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(function () {
                showToast('Layar penuh tidak didukung browser ini', 'error');
            });
        } else {
            document.exitFullscreen();
        }
    });

    document.getElementById('coordText').addEventListener('click', function () {
        state.coordDMS = !state.coordDMS;
        showToast(state.coordDMS ? 'Format koordinat: DMS (Derajat Menit Detik)' : 'Format koordinat: Desimal (DD)');
    });

    document.getElementById('compassBtn').addEventListener('click', function () {
        map.getView().animate({ rotation: 0, duration: 250 });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        var tag = e.target.tagName;
        var inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

        if (e.key === 'Escape') {
            if (state.activeTool) {
                setActiveTool(null);
            } else if (quickResults.classList.contains('open')) {
                quickResults.classList.remove('open');
            } else if (popupEl.style.display === 'block') {
                closePopup();
            } else if (state.drawerOpen) {
                toggleDrawer(false);
            }
            return;
        }
        if (inInput) return;

        if (e.key === '/') {
            e.preventDefault();
            quickInput.focus();
        } else if (e.key.toLowerCase() === 'l') {
            sidebarToggleBtn.click();
        } else if (e.key.toLowerCase() === 'h') {
            fitDowongan(true);
        } else if (e.key.toLowerCase() === 't') {
            toggleDrawer();
        } else if (e.key.toLowerCase() === 'f') {
            document.getElementById('fullscreenBtn').click();
        }
    });

    // ----------------------------------------------------------------------
    // 19. Initial Boot
    // ----------------------------------------------------------------------
    populateFilterDropdowns();
    applyFilters();
})();
