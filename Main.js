const fuelTelemetryData = {
    jetA: { 
        name: "Jet A/A-1 Fuel",  thrust: 75.0, burn: 2.50, carbon: 100, 
        bladeSpeed: "0.15s", fastBladeSpeed: "0.05s", flameColor: "#38bdf8", plumeScale: "scaleY(1.0)" 
    },
    jetB: { 
        name: "Jet B Fuel",  thrust: 73.8, burn: 2.62, carbon: 98, 
        bladeSpeed: "0.16s", fastBladeSpeed: "0.055s", flameColor: "#22d3ee", plumeScale: "scaleY(0.98)" 
    },
    avgas: { 
        name: "Avgas 100LL",  thrust: 62.1, burn: 2.85, carbon: 115, 
        bladeSpeed: "0.22s", fastBladeSpeed: "0.08s", flameColor: "#fb923c", plumeScale: "scaleY(0.82)" 
    },
    saf: { 
        name: "SAF Band",   thrust: 74.2, burn: 2.55, carbon: 20,  
        bladeSpeed: "0.16s", fastBladeSpeed: "0.06s", flameColor: "#4ade80", plumeScale: "scaleY(0.95)" 
    },
    hydrogen: { 
        name: "Liquid Hydrogen", thrust: 88.0, burn: 0.90, carbon: 0,   
        bladeSpeed: "0.06s", fastBladeSpeed: "0.02s", flameColor: "#ef4444", plumeScale: "scaleY(1.4)" 
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const fuelTabs = document.querySelectorAll(".fuel-tab");
    
    const thrustLabel = document.getElementById("thrust-display");
    const burnLabel   = document.getElementById("burn-display");
    const carbonLabel = document.getElementById("co2-display");
    const nameLabel   = document.getElementById("current-fuel-lbl");
    
    const leftBurner   = document.getElementById("left-burner-glow");
    const rightBurner  = document.getElementById("right-burner-glow");
    const exhaustPlume = document.getElementById("exhaust-plume");
    const engineSvg    = document.getElementById("vertical-engine-svg");

    if (fuelTabs.length > 0) {
        fuelTabs.forEach(tab => {
            tab.addEventListener("click", () => {
                fuelTabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");

                const targetFuelKey = tab.getAttribute("data-fuel");
                const metrics = fuelTelemetryData[targetFuelKey];

                thrustLabel.innerHTML = `${metrics.thrust.toFixed(1)} <span class="unit">kN</span>`;
                burnLabel.innerHTML   = `${metrics.burn.toFixed(2)} <span class="unit">kg/s</span>`;
                carbonLabel.innerHTML = `${metrics.carbon} <span class="unit">%</span>`;
                
                nameLabel.textContent = metrics.name;

                if (engineSvg) {
                    engineSvg.style.setProperty('--blade-speed', metrics.bladeSpeed);
                    engineSvg.style.setProperty('--blade-speed-fast', metrics.fastBladeSpeed);
                }

                if (leftBurner && rightBurner) {
                    leftBurner.style.fill = metrics.flameColor;
                    rightBurner.style.fill = metrics.flameColor;
                }

                if (exhaustPlume) {
                    exhaustPlume.style.transform = `translateX(-50%) ${metrics.plumeScale}`;
                    exhaustPlume.style.background = `linear-gradient(180deg, ${metrics.flameColor} 0%, rgba(255,255,255,0.05) 50%, transparent 100%)`;
                }
            });
        });
    }
});
