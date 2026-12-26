# CNN FPGA Studio

CNN FPGA Studio is a local browser workspace for exploring the architecture in quotation KS6315 with a **Python software model**. It runs without an FPGA board, Verilog simulator, or Vivado.

## What the model does

- Generates deterministic signed INT4, INT8, or INT16 feature maps and weights.
- Computes convolution, signed 32 bit accumulation, ReLU, and optional 2 × 2 max pooling.
- Computes outputs twice: a direct reference implementation and a tiled processing element implementation. Every output is compared.
- Models AXI Stream input and output transfers with TVALID, TREADY, TDATA, and TLAST. It records sampled load, compute, and output cycles, plus latency and throughput.
- Estimates LUT, flip-flop, BRAM, DSP, timing, and power from architecture parameters and a reference device capacity table.
- Exports a JSON model artifact after the simulation and estimate stages.

The resource, timing, power, and capacity values are **software estimates**. Python cannot reproduce Vivado synthesis, place and route, static timing analysis, xsim, or a programmable FPGA bitstream. The exported `.model.json` file is a record of the model run and cannot program a device. The Model Source screen includes the SystemVerilog RTL modules and testbenches from `fpga/` for inspection and download; the app does not execute them.

## Requirements

- Node.js 22.13 or newer and npm
- Python 3.10 or newer on `PATH` (or set `CNN_STUDIO_PYTHON` to a Python executable)

## Run locally

```powershell
npm install
npm run dev
```

On Windows PowerShell systems that block `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev`.
Open the URL printed by Vite, usually `http://localhost:5173`.
The Python API is also available when using `npm run preview` after a build.

Run **Simulation → Resource Estimate → Timing Estimate → Model Artifact**. Change dimensions, precision, PE lanes, pooling, clock target, or reference part in Settings. Results from a previous configuration are cleared when settings change. The toolbar saves and opens project settings as JSON; reports and the model artifact can also be downloaded.

## Simulation session indicator

Clicking **Start simulation** on the project summary, **Run simulation** on the simulation screen, or the toolbar Run action starts the Python simulation and writes numeric `1` to `ks5703/LED` in the supplied Realtime Database. The value stays `1` after the Python run finishes. Closing the browser tab or stopping the local app resets it to `0`; a server-side disconnect action also resets it if the browser connection drops unexpectedly. This path is created automatically by the first permitted write. Database rules must allow this browser client to write the path. The Python model runs locally after the status connection starts; a connection failure prevents the run and reports an error.

## Checks

```powershell
npm run build
npm run typecheck:studio
npm test
```

`npm test` runs the UI checks, screen render check, and Python model tests.

The main Python model is [scripts/python_flow.py](scripts/python_flow.py). The local Vite API bridge is [scripts/studio-api.mjs](scripts/studio-api.mjs). The browser screens and state live in [app/studio/](app/studio/).
