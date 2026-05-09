particlesJS("particles-js", {
  particles: {
    number: {
      value: 90,
      density: {
        enable: true,
        value_area: 800
      }
    },
    color: {
      value: "#000000"   // 🖤 noir
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5,
      random: true
    },
    size: {
      value: 3,
      random: true
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#000000",   // 🖤 نفس اللون
      opacity: 0.25,
      width: 1
    },
    move: {
      enable: true,
      speed: 2.5,
      random: true,
      out_mode: "out"
    }
  },
  interactivity: {
    events: {
      onhover: {
        enable: true,
        mode: "grab"
      },
      onclick: {
        enable: true,
        mode: "push"
      }
    },
    modes: {
      grab: {
        distance: 160,
        line_linked: {
          opacity: 0.4
        }
      }
    }
  },
  retina_detect: true
});