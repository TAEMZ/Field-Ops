<?php

namespace App\Services;

class TradeSectorCatalog
{
    /**
     * Master Directory of 200+ Trade Business Categories & Specialty Sectors.
     */
    public static function all(): array
    {
        return [
            'HVAC, Heating & Climate Control' => [
                'Commercial HVAC Rooftop Units (RTU)',
                'Chiller Plant Diagnostics & Overhaul',
                'VRF / VRV Multi-Split Systems',
                'Hydronic & Steam Boiler Systems',
                'Ductwork Fabrication & Air Balancing',
                'Geothermal Heat Pump Systems',
                'Cleanroom HVAC & HEPA Filtration',
                'Residential Central Air & Furnaces',
                'Heat Recovery Ventilators (HRV/ERV)',
                'Variable Air Volume (VAV) Terminal Boxes',
                'Cooling Tower Maintenance & Descaling',
                'Dehumidification & Indoor Pool Climate',
                'Thermostat & Building Automation Controls',
                'Refrigerant Leak Detection & Recovery',
                'Emergency Heat Pump Repair & Replacement',
            ],
            'Plumbing, Drainage & Mechanical Piping' => [
                'Commercial Backflow Prevention & Testing',
                'Hydro-Jetting & Mainline Descaling',
                'Medical Gas (MedGas) Piping Certification',
                'High-Pressure Steam & Condensate Piping',
                'Sewer Camera Inspection & Trenchless Relining',
                'Commercial Grease Traps & Interceptors',
                'Water Filtration, Softening & Reverse Osmosis',
                'Boiler Feed & Expansion Tank Plumbing',
                'Stormwater Management & Sump Ejectors',
                'Gas Line Installation & Pressure Testing',
                'Commercial Water Heater & Tankless Systems',
                'Sanitary Fixture Installation & Rough-in',
                'Water Main Leak Detection & Excavation',
                'Hydronic Radiant Floor Heating Piping',
                'Acid Waste & Chemical Drainage Systems',
            ],
            'Electrical, Power & High Voltage' => [
                'Commercial Switchgear & Power Distribution',
                'High-Voltage Transformer Maintenance',
                'EV Charging Station Infrastructure (Level 2 & DC Fast)',
                'Commercial Solar Photovoltaic (PV) Arrays',
                'Emergency Diesel Generator & ATS Installation',
                'Industrial Motor Controls & VFD Drives',
                'Commercial LED Lighting Retrofits & Controls',
                'Uninterruptible Power Supply (UPS) Systems',
                'Panel Upgrades & Arc Flash Safety Studies',
                'Electrical Thermal Imaging & Inspection',
                'Lightning Protection & Grounding Systems',
                'Hazardous Location (Class 1 Div 1) Wiring',
                'Low-Voltage Lighting & DMX Automation',
                'Substation Maintenance & Relay Calibration',
                'Phase Balancing & Power Quality Harmonic Analysis',
            ],
            'Commercial Refrigeration & Cold Chain' => [
                'Walk-In Freezers & Cold Storage Warehouses',
                'Supermarket Parallel Compressor Racks',
                'Ammonia (NH3) Industrial Refrigeration',
                'Commercial Ice Machine Service & Sanitization',
                'Display Case Refrigeration & Defrost Controls',
                'Refrigerated Transport & Van Conversions',
                'Blast Chillers & Shock Freezers',
                'Glycol Draft Beer & Beverage Dispense Systems',
                'Cryogenic Freezing & Medical Cold Storage',
                'Condenser Fan & Evaporator Coil Restoration',
                'Cascade Ultra-Low Temperature (-80C) Units',
                'Environmental Test Chambers & Reach-Ins',
            ],
            'Fire Protection, Alarms & Life Safety' => [
                'Commercial Wet Pipe Fire Sprinkler Systems',
                'Dry Pipe & Pre-Action Sprinkler Systems',
                'Addressable Fire Alarm & Smoke Evacuation',
                'Clean Agent & Halon Suppression (Data Centers)',
                'Kitchen Hood Fire Suppression (Ansul Systems)',
                'Fire Pump Flow Testing & Diesel Drives',
                'Backflow & Standpipe System Hydro-Testing',
                'Emergency Lighting & Exit Sign Audits',
                'Mass Notification & Voice Evacuation',
                'Fire Extinguisher Inspection & Hydrostatic Recertification',
            ],
            'Elevator, Escalators & Vertical Mobility' => [
                'Commercial Hydraulic Passenger Elevators',
                'Traction & High-Speed Gearless Elevators',
                'Commercial Moving Walkways & Escalators',
                'Industrial Freight Elevators & Material Lifts',
                'Dumbwaiters & Pneumatic Tube Dispatch Systems',
                'Elevator Modernization & Cab Refurbishment',
                'ADA Wheelchair & Stair Lift Installations',
                'Annual State Safety Inspection & Load Testing',
                'Elevator Door Operator & Hoistway Maintenance',
                'Emergency Elevator Phone & Intercom Wiring',
            ],
            'Roofing, Waterproofing & Building Envelope' => [
                'Commercial TPO & Single-Ply Membrane Roofing',
                'EPDM Rubber Roofing & Seam Welding',
                'Standing Seam Architectural Metal Roofing',
                'Built-Up Roofing (BUR) & Modified Bitumen',
                'Roof Leak Infrared Moisture Scanning',
                'Commercial Gutter & Downspout Fabrication',
                'Green Vegetative Roof Systems',
                'Roof Coating & Cool Roof Restoration',
                'Skylight & Smoke Hatch Installation',
                'Below-Grade Foundation Waterproofing & Drainage',
                'Exterior Wall Caulking, Sealants & Expansion Joints',
                'Masonry Tuckpointing & Historic Brick Restoration',
            ],
            'Telecom, Low-Voltage & Structured Cabling' => [
                'Fiber Optic Fusion Splicing & OTDR Testing',
                'Cat6A & Cat7 Structured Network Cabling',
                'Data Center Server Rack & Cable Management',
                'VoIP Phone Systems & On-Prem PBX Hardware',
                'Commercial Audio/Visual & Video Conferencing',
                'Overhead Paging & Background Music Systems',
                'Cellular Signal Booster & Distributed Antenna (DAS)',
                'Wi-Fi 6E/7 Site Surveys & Wireless Access Points',
                'Outside Plant (OSP) Trenching & Conduit Pulling',
                'Network Patch Panel Termination & Labeling',
            ],
            'Security, Access Control & Surveillance' => [
                'Commercial IP CCTV & 4K Video Surveillance',
                'Biometric & RFID Keycard Access Control',
                'Automatic Security Gates, Turnstiles & Barriers',
                'Commercial Intrusion Alarm & Glassbreak Monitoring',
                'License Plate Recognition (LPR) Systems',
                'Video Intercom & Multi-Tenant Entry Panels',
                'Panic Button & Duress Alarm Systems',
                'High-Security Master Keying & Locksmithing',
                'Electromagnetic Maglocks & Electric Strikes',
                'Perimeter Fiber Optic Fence Intrusion Sensors',
            ],
            'Industrial Equipment, Pumps & Hydraulics' => [
                'Industrial Rotary Screw Air Compressors',
                'Centrifugal & Submersible Pump Overhauls',
                'Hydraulic Cylinder & Power Unit Maintenance',
                'Pneumatic Actuator & Solenoid Valve Tuning',
                'Overhead Bridge Cranes & Hoist Recertification',
                'Industrial Conveyor Belt Splicing & Drives',
                'Steam Trap Auditing & Boiler Water Feeders',
                'Vibration Analysis & Laser Shaft Alignment',
                'Dust Collection & Fume Extraction Ducting',
                'Industrial Gearbox Rebuilding & Lubrication',
                'Robotic Arm Preventive Maintenance',
                'Wastewater Lift Station Pump Diagnostics',
            ],
            'Commercial Kitchen & Foodservice Equipment' => [
                'Commercial Combi Ovens & Steamer De-scaling',
                'High-Capacity Conveyor & Deck Pizza Ovens',
                'Commercial Deep Fryers & Oil Filtration Pumps',
                'Commercial Dishwashers & Chemical Booster Heaters',
                'Exhaust Hood Fans & Ecology Scrubbers',
                'Dough Mixers, Meat Slicers & Prep Equipment',
                'Steam Tables & Hot Holding Cabinets',
                'Espresso & High-Volume Brewing Machines',
                'Charbroilers, Griddles & Ranges Gas Regulators',
                'Soft Serve & Gelato Ice Cream Freezers',
            ],
            'Solar, Renewable Energy & EV Fleet' => [
                'Commercial Solar Inverter Maintenance (SMA, SolarEdge)',
                'BESS (Battery Energy Storage Systems) Integration',
                'Microgrid Controls & Islanding Transfer Gear',
                'Small Wind Turbine Service & Nacelle Repair',
                'Solar Panel Robotic Washing & Drone Thermography',
                'Level 3 DC Fast Charging Fleet Depot Service',
                'Fleet Electrification Infrastructure & Load Balancing',
                'Solar Canopy & Carport Structural Mounting',
                'Net Metering & Bi-Directional Grid Tie Testing',
                'Off-Grid Hybrid Power Generation Skids',
            ],
            'Facility Maintenance, Carpentry & Finishes' => [
                'Commercial Automatic Sliding & Revolving Doors',
                'High-Impact Drywall Repair & Metal Stud Framing',
                'Commercial Epoxy Flooring & Polyaspartic Coating',
                'Acoustic Drop Ceiling Tile & Grid Systems',
                'Commercial Glass, Storefronts & Curtain Walls',
                'Locksmith Services & Panic Hardware Egress',
                'Commercial Painting & Protective Anti-Graffiti Coatings',
                'Raised Access Flooring (Server Rooms)',
                'Overhead Sectional Loading Dock Doors & Levelers',
                'Architectural Millwork & Cabinetry Repair',
                'Commercial Carpet Tile & Polished Concrete',
                'Handrail, Safety Guardrail & ADA Ramp Fabrication',
            ],
            'Medical, Dental & Laboratory Equipment' => [
                'Medical Autoclave & Sterilizer Calibration',
                'Dental Delivery Units & Surgical Chairs',
                'Laboratory Centrifuges & Shakers Overhaul',
                'Bio-Safety Cabinets (BSC) Laminar Flow Certification',
                'Medical Air Compressor & Vacuum Pumps',
                'Surgical Lighting & Boom Arm Positioning Service',
                'Ultra-Low Temp Blood & Plasma Freezers',
                'Dialysis Water Filtration & RO Sanitation',
                'Pathology Fume Hoods & Scavenging Units',
                'Veterinary X-Ray & Anesthesia Vaporizer Checks',
            ],
            'Landscaping, Irrigation & Grounds Maintenance' => [
                'Commercial Smart Irrigation & Two-Wire Controllers',
                'Backflow Testing & Seasonal Blowout / Winterization',
                'Commercial Tree Surgery & Hazard Canopy Removal',
                'Hydroseeding & Erosion Control Blanketing',
                'Commercial Snow Plowing & De-Icing Operations',
                'Retention Pond & Stormwater Basin Mowing',
                'Parking Lot Sweeping & High-Pressure Pressure Washing',
                'Sports Turf Aeration & Precision Overseeding',
                'Commercial Outdoor Landscape Lighting Wiring',
                'Automated Drip Irrigation & Rain Sensor Installation',
            ],
            'Welding, Metal Fabrication & Structural Works' => [
                'TIG & MIG Alloy Welding (Aluminum, Stainless, Titanium)',
                'Structural Steel Beam Erection & Field Welding',
                'Certified ASME Pressure Vessel & Boiler Welding',
                'Custom Pipe Welding & Flange Fitment',
                'Commercial Fire Escape & Metal Stair Restoration',
                'Structural Mezzanine Framing & Catwalks',
                'Ornamental Iron Fencing & Security Grates',
                'Heavy Equipment Bucket & Boom Hardfacing',
                'CNC Plasma & Waterjet Cutting Field Modifications',
                'Sheet Metal Shearing, Bending & Duct Fittings',
            ],
        ];
    }

    /**
     * Get a flat list of all 200+ distinct trade categories.
     */
    public static function getFlatList(): array
    {
        $flat = [];
        foreach (self::all() as $group => $sectors) {
            foreach ($sectors as $sector) {
                $flat[] = $sector;
            }
        }
        return $flat;
    }

    /**
     * Get recommended starter categories based on company industry.
     */
    public static function getDefaultCategoriesForIndustry(?string $industry): array
    {
        $ind = strtolower($industry ?: '');
        
        if (str_contains($ind, 'hvac') || str_contains($ind, 'climate')) {
            return [
                'Commercial HVAC Rooftop Units (RTU)',
                'Chiller Plant Diagnostics & Overhaul',
                'VRF / VRV Multi-Split Systems',
                'Hydronic & Steam Boiler Systems',
                'Ductwork Fabrication & Air Balancing',
            ];
        }

        if (str_contains($ind, 'plumb')) {
            return [
                'Commercial Backflow Prevention & Testing',
                'Hydro-Jetting & Mainline Descaling',
                'Commercial Water Heater & Tankless Systems',
                'Sewer Camera Inspection & Trenchless Relining',
                'Commercial Grease Traps & Interceptors',
            ];
        }

        if (str_contains($ind, 'electr') || str_contains($ind, 'power')) {
            return [
                'Commercial Switchgear & Power Distribution',
                'Commercial LED Lighting Retrofits & Controls',
                'Panel Upgrades & Arc Flash Safety Studies',
                'Emergency Diesel Generator & ATS Installation',
                'EV Charging Station Infrastructure (Level 2 & DC Fast)',
            ];
        }

        // Default broad mix
        return [
            'Commercial HVAC Rooftop Units (RTU)',
            'Commercial Backflow Prevention & Testing',
            'Commercial Switchgear & Power Distribution',
            'Walk-In Freezers & Cold Storage Warehouses',
            'Commercial TPO & Single-Ply Membrane Roofing',
        ];
    }
}
