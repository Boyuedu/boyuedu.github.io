(() => {
  const map = L.map('us-map', { minZoom: 2, maxZoom: 7, zoomSnap: 0.25 })
    .fitBounds([[24.4, -125], [49.5, -66.9]], { padding: [20, 20] });
  map.attributionControl.setPrefix(false);
  map.attributionControl.addAttribution(
    'State boundaries: <a href="https://tigerweb.geo.census.gov/arcgis/rest/services/Generalized_ACS2024/State_County/MapServer/9" target="_blank" rel="noopener noreferrer">U.S. Census Bureau</a>'
  );

  function statePage(name) {
    return '../travel/' + name.toLowerCase().replace(/ /g, '-') + '.html';
  }

  function openState(name) {
    window.open(statePage(name), '_blank', 'noopener,noreferrer');
  }

  const stateMarkers = [
    { name: "Wisconsin", abbr: "WI", lat: 44.5, lng: -89.5 },
    { name: "Illinois", abbr: "IL", lat: 40.0, lng: -89.0 },
    { name: "Iowa", abbr: "IA", lat: 42.0, lng: -93.0 },
    { name: "Colorado", abbr: "CO", lat: 39.0, lng: -105.5 },
    { name: "Nebraska", abbr: "NE", lat: 41.5, lng: -99.5 },
    { name: "Utah", abbr: "UT", lat: 39.3, lng: -111.5 },
    { name: "California", abbr: "CA", lat: 37.2, lng: -119.0 },
    { name: "Nevada", abbr: "NV", lat: 39.5, lng: -116.8 },
    { name: "New York", abbr: "NY", lat: 43.0, lng: -75.0 },
    { name: "Florida", abbr: "FL", lat: 27.7, lng: -81.5 },
    { name: "Michigan", abbr: "MI", lat: 44.0, lng: -85.5 },
    { name: "Indiana", abbr: "IN", lat: 39.9, lng: -86.3 }
  ];

  const galleryStates = new Map(stateMarkers.map(state => [state.abbr, state.name]));

  L.geoJSON(usStateBoundaries, {
    style(feature) {
      const hasGallery = galleryStates.has(feature.properties.abbr);
      return {
        color: hasGallery ? '#7bc0cd' : '#576d7c',
        weight: 1,
        fillColor: hasGallery ? '#346273' : '#253746',
        fillOpacity: hasGallery ? 0.85 : 0.7,
        interactive: hasGallery
      };
    },
    onEachFeature(feature, layer) {
      const stateName = galleryStates.get(feature.properties.abbr);
      if (!stateName) return;
      layer.bindTooltip(stateName);
      layer.on('click', () => openState(stateName));
      layer.on('mouseover', () => layer.setStyle({ fillColor: '#4c8291' }));
      layer.on('mouseout', () => layer.setStyle({ fillColor: '#346273' }));
    }
  }).addTo(map);

  stateMarkers.forEach(state => {
    const marker = L.marker([state.lat, state.lng]).addTo(map);
    marker.bindTooltip(`<div class="custom-label">${state.abbr}</div>`, {
      permanent: false,
      direction: 'top',
      offset: [0, -10]
    });
    marker.on('click', () => openState(state.name));
  });
})();
