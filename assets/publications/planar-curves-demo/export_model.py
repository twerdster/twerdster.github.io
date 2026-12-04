"""Export the replication's Figure 3 checkpoint for the website demo.

Usage: python export_model.py checkpoints/best.pt model-weights.json
"""

import argparse
import hashlib
import json
from pathlib import Path

import torch


def export_layer(state, prefix, shape):
    weight = state[prefix + ".weight"]
    bias = state[prefix + ".bias"]
    if (weight.shape != shape or bias.shape != shape[:1]
            or weight.dtype != torch.float32 or bias.dtype != torch.float32):
        raise ValueError(f"Unexpected checkpoint layer: {prefix}")
    # Nine significant digits suffice to round-trip an IEEE 754 binary32 value.
    return {"weight": [float(f"{v:.9g}") for v in weight.flatten().tolist()],
            "bias": [float(f"{v:.9g}") for v in bias.tolist()]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkpoint", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    checkpoint = torch.load(args.checkpoint, map_location="cpu", weights_only=True)
    state = checkpoint["model"]
    convolutions = []
    for stage, in_channels in enumerate((2, 1, 1)):
        convolutions.append(export_layer(state, f"stages.{stage}.0", (15, in_channels, 5)))
        convolutions.append(export_layer(state, f"stages.{stage}.2", (15, 15, 5)))
    payload = {
        "format": "planar-curves-figure3-v1",
        "source": {
            "checkpoint_sha256": hashlib.sha256(args.checkpoint.read_bytes()).hexdigest(),
            "epoch": int(checkpoint["epoch"]),
        },
        "convolutions": convolutions,
        "readout": export_layer(state, "readout", (1, 15, 1)),
    }
    args.output.write_text(json.dumps(payload, separators=(",", ":"), allow_nan=False) + "\n")


if __name__ == "__main__":
    main()
