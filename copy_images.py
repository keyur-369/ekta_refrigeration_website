import shutil
import os

images = {
    "prod_ac_1783026519928.png": "prod_ac.png",
    "prod_water_cooler_1783026532346.png": "prod_water_cooler.png",
    "prod_freezer_1783026541059.png": "prod_freezer.png",
    "prod_microwave_1783026550429.png": "prod_microwave.png",
    "prod_fan_1783026560017.png": "prod_fan.png",
    "prod_water_heater_1783026568968.png": "prod_water_heater.png",
    "prod_mixer_1783026579089.png": "prod_mixer.png",
    "prod_electrical_1783026592373.png": "prod_electrical.png",
    "prod_home_appliance_1783026601728.png": "prod_home_appliance.png",
    "prod_new_arrival_1783026611303.png": "prod_new_arrival.png",
}

src_dir = r"C:\Users\Dell\.gemini\antigravity-ide\brain\7dbac02a-2cd6-41c1-9536-1b015c3573b4"
dst_dir = r"d:\shop website\products"

os.makedirs(dst_dir, exist_ok=True)

for src_name, dst_name in images.items():
    src_path = os.path.join(src_dir, src_name)
    dst_path = os.path.join(dst_dir, dst_name)
    shutil.copy2(src_path, dst_path)
    print(f"Copied {src_name} to {dst_name}")
