 import { useEffect, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const init = async () => {
      await loadSlim();
      setLoaded(true);
    };

    init();
  }, []);

  if (!loaded) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },

        background: {
          color: "#0a0f1f",
        },

        particles: {
          number: {
            value: 100,
          },

          color: {
            value: "#00d9ff",
          },

          links: {
            enable: true,
            color: "#00d9ff",
            distance: 150,
            opacity: 0.4,
            width: 1,
          },

          move: {
            enable: true,
            speed: 1,
          },

          size: {
            value: 2,
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
          },

          modes: {
            grab: {
              distance: 200,
              links: {
                opacity: 1,
              },
            },

            push: {
              quantity: 4,
            },
          },
        },
      }}
    />
  );
}