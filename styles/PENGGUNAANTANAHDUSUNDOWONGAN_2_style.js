var size = 0;
var placement = 'point';

var DOWONGAN_PALETTE = {
    '[6] Permukiman': 'rgba(224,122,56,1.0)',
    '[3] Pertanian': 'rgba(82,166,99,1.0)',
    '[2] Padang': 'rgba(168,198,108,1.0)',
    '[11] Ekonomi/Jasa': 'rgba(201,74,90,1.0)',
    '[13] Fasilitas Umum / Sosial': 'rgba(124,92,191,1.0)',
    '[8] Industri': 'rgba(92,111,130,1.0)',
    '[5] Perairan Darat': 'rgba(47,148,201,1.0)',
    '[4] Tanah Terbuka': 'rgba(216,185,121,1.0)',
    '[10] Peternakan': 'rgba(142,107,79,1.0)',
    '[7] Instalasi': 'rgba(51,65,85,1.0)',
    'default': 'rgba(148,163,184,1.0)'
};

function categories_PENGGUNAANTANAHDUSUNDOWONGAN_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    var fillColor = DOWONGAN_PALETTE[valueStr] || DOWONGAN_PALETTE['default'];
    return [new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: 'rgba(20,36,32,0.55)',
            lineDash: null,
            lineCap: 'butt',
            lineJoin: 'round',
            width: 0.9
        }),
        fill: new ol.style.Fill({ color: fillColor }),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
}

var style_PENGGUNAANTANAHDUSUNDOWONGAN_2 = function(feature, resolution) {
    var labelText = "";
    var value = feature.get("Pengg_Umum");
    var labelFont = "12px 'Plus Jakarta Sans', sans-serif";
    var labelFill = "#142420";
    var bufferColor = "#ffffff";
    var bufferWidth = 3;
    var textAlign = 'center';
    var offsetX = 0;
    var offsetY = 0;
    var overflow = false;
    var repeat = 0;
    var placement = 'point';

    return categories_PENGGUNAANTANAHDUSUNDOWONGAN_2(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);
};
