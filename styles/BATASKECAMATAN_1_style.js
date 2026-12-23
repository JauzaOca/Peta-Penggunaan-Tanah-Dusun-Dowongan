var size = 0;
var placement = 'point';

var style_BATASKECAMATAN_1 = function(feature, resolution) {
    var name = feature.get("NAMOBJ") ? String(feature.get("NAMOBJ")) : "";
    var isTarget = name.toLowerCase() === 'banyuraden';
    return [new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: isTarget ? 'rgba(245,158,11,0.95)' : 'rgba(245,190,75,0.55)',
            lineDash: isTarget ? [10, 6] : [5, 6],
            lineCap: 'round',
            lineJoin: 'round',
            width: isTarget ? 2.8 : 1.3
        }),
        fill: isTarget ? new ol.style.Fill({ color: 'rgba(245,158,11,0.03)' }) : undefined,
        text: resolution < 12 && name ? new ol.style.Text({
            text: name.toUpperCase(),
            font: isTarget ? "700 13px 'Plus Jakarta Sans', sans-serif" : "600 11px 'Plus Jakarta Sans', sans-serif",
            fill: new ol.style.Fill({ color: isTarget ? '#fef3c7' : 'rgba(255,255,255,0.85)' }),
            stroke: new ol.style.Stroke({ color: 'rgba(15,23,42,0.85)', width: 3.5 }),
            overflow: false
        }) : undefined
    })];
};
