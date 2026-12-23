export const DEFAULT_SENSORS = {
  grid_power: "sensor.victron_cerbo_gx_system_grid_inverter_input_power_l1",
  grid_voltage: "sensor.victron_cerbo_gx_system_grid_output_voltage_phase_1_vac",
  grid_current: "sensor.victron_cerbo_gx_system_grid_output_current_phase_l1_a",
  loads_power: "sensor.victron_cerbo_gx_system_grid_inverter_output_power_l1",
  loads_frequency: "sensor.viktron_victron_cerbo_gx_system_grid_output_frequency_phase_1_hz",
  battery_soc: "sensor.topband_battery_charge",
  battery_power: "sensor.victron_cerbo_gx_system_dc_battery_power",
  battery_voltage: "sensor.victron_cerbo_gx_system_dc_battery_voltage",
  battery_current: "sensor.victron_cerbo_gx_system_dc_battery_current",
  battery_temp: "sensor.victron_mqtt_c0619ab7cf50_battery_512_battery_temperature",
  pv_power: "sensor.victron_cerbo_gx_system_solar_dc_pv_power",
  pv_voltage: "sensor.victron_cerbo_gx_system_solar_dc_pv_voltage",
  pv_current: "sensor.victron_cerbo_gx_system_solar_dc_pv_current",
  inverter_state: "sensor.viktron_victron_cerbo_gx_system_victron_inverter_status"
};
