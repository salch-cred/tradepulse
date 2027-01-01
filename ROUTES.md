# Flevyo Routes

Open routes.html. Search by name or port code; pick a specific terminal where codes overlap. The planner calculates a shortest path by distance, not cost or service availability. Time uses constant entered speed plus allowances. Changing canal options retains the financial inputs: recheck freight for every route. Endpoint changes clear prices. Figures in USD are user scenarios, not quotes. Weather is optional; it sends the two coordinates to Open-Meteo on request. OpenStreetMap supplies map tiles, subject to its tile usage policy. No simulated vessel or AIS interpolation.

Run `uv run --with searoute==1.7.1 --with networkx python tools/build_routes.py` after a port refresh to rebuild network.js. Run `uv run --with playwright python tools/test_routes.py` with Chrome installed.

The graph is reformatted from [SeaRoute Python](https://github.com/genthalili/searoute-py), source Apache 2.0 (LICENSE-searoute), based on the ORNL CTA Global Shipping Lane Network, Eurostat SeaRoute and subsequent adjustments. Ports are from NGA World Port Index. Data retain their respective terms. No navigation, safety or real-time routing guarantee. Nearest-node straight links may cross land; links over 100 km and same-node pairs are rejected. Restrictions exclude edges labeled with named passages only.
