// Exercise the actual MapComponent tracking code without a browser or live game.
// Leaflet/Angular are mocked here; the real UI is compiled in the Windows build.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = fs.readFileSync('ui/src/modules/map/containers/map/map.component.ts', 'utf8');
const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019, experimentalDecorators: true },
}).outputText;
const layerGroup = () => {
    const items = new Set();
    return {
        addLayer(m) { items.add(m); },
        removeLayer(m) { items.delete(m); },
        hasLayer(m) { return items.has(m); },
        count: () => items.size,
    };
};
const leaflet = {
    layerGroup,
    tooltip: () => ({ setContent(content) { this.content = content; return this; } }),
    marker: (position) => ({
        position,
        setLatLng(p) { this.position = p; return this; },
        bindTooltip(t) { this.tooltip = t; return this; },
    }),
    divIcon: (options) => options,
};
const moduleMock = { exports: {} };
vm.runInNewContext(js, {
    exports: moduleMock.exports,
    module: moduleMock,
    require: (name) => {
        if (name === 'leaflet') return leaflet;
        if (name === '@angular/core') return { Component: () => (cls) => cls };
        if (name === 'rxjs') return { Subject: class {} };
        return {};
    },
    document: { createElement: () => ({ textContent: '' }) },
    console,
});
const component = new moduleMock.exports.MapComponent({}, {});
component.info = { worldSize: 1000 };
component.map = { unproject: (coordinates) => coordinates };
component.unproject = (coordinates) => coordinates;
const layer = (key) => component.layers.get(key);
const entry = (id, name, position, category = 'MAN') => ({ id, name, type: name, position, category });
let passed = 0;
const test = (name, callback) => { callback(); passed++; console.log('PASS: ' + name); };

test('player moves without creating duplicate markers', () => {
    component.updatePlayers([entry(1, 'Alice', '100 0 200')]);
    const first = layer('playerLayer').markers[0].marker;
    for (let i = 0; i < 100; i++) component.updatePlayers([entry(1, 'Alice', '120 0 220')]);
    assert.equal(layer('playerLayer').markers.length, 1);
    assert.equal(layer('playerLayer').layer.count(), 1);
    assert.equal(layer('playerLayer').markers[0].marker, first);
    assert.equal(first.position[0], 120);
    assert.equal(first.position[1], 780);
});
test('disconnect and invalid coordinates remove stale markers', () => {
    component.updatePlayers([entry(1, 'Alice', 'invalid'), entry(2, 'Bob', '20 0 30')]);
    assert.equal(layer('playerLayer').markers.length, 1);
    assert.equal(layer('playerLayer').markers[0].id, '2');
    component.updatePlayers([]);
    assert.equal(layer('playerLayer').layer.count(), 0);
});
test('duplicate vehicle IDs and category changes leave one marker', () => {
    component.updateVehicles([entry(3, 'Car', '10 0 20', 'GROUND'), entry(3, 'Boat', '20 0 30', 'SEA')]);
    assert.equal(layer('vehicleLayer').layer.count(), 0);
    assert.equal(layer('boatLayer').layer.count(), 1);
    component.updateVehicles([entry(3, 'Heli', '30 0 40', 'AIR')]);
    assert.equal(layer('boatLayer').layer.count(), 0);
    assert.equal(layer('airLayer').layer.count(), 1);
    component.updateVehicles([]);
    assert.equal(layer('airLayer').layer.count(), 0);
});
test('search persists through incoming reports', () => {
    component.updatePlayers([entry(1, 'Alice', '10 0 20'), entry(2, 'Bob', '20 0 30')]);
    component.search('alice');
    component.updatePlayers([entry(1, 'Alice', '30 0 40'), entry(2, 'Bob', '40 0 50')]);
    assert.equal(layer('playerLayer').layer.count(), 1);
    component.search('');
    assert.equal(layer('playerLayer').layer.count(), 2);
});
test('player names are text, not HTML', () => {
    const name = '<img src=x onerror=alert(1)>';
    component.updatePlayers([entry(7, name, '10 0 20')]);
    const label = layer('playerLayer').markers[0].toolTip.content;
    assert.equal(label.textContent, name);
});
console.log('Map tracking regression tests: ' + passed + '/5 passed');
