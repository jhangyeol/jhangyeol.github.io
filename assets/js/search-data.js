// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-started-undergraduate-research-internship-at-effl-lab-postech",
          title: 'Started undergraduate research internship at EFFL Lab, POSTECH.',
          description: "",
          section: "News",},{id: "news-started-undergraduate-research-internship-at-edgeai-lab-yonsei-university",
          title: 'Started undergraduate research internship at EdgeAI Lab, Yonsei University.',
          description: "",
          section: "News",},{id: "news-i-will-be-joining-the-school-of-computing-at-kaist-as-an-incoming-master-s-student-in-the-2026-fall-semester",
          title: 'I will be joining the School of Computing at KAIST as an incoming...',
          description: "",
          section: "News",},{id: "news-my-co-first-author-paper-disentangled-sparse-representations-for-concept-separated-diffusion-unlearning-has-been-accepted-to-neurips-2026-see-you-in-sydney",
          title: 'My co-first author paper ‘Disentangled Sparse Representations for Concept-Separated Diffusion Unlearning’ has been...',
          description: "",
          section: "News",},{id: "projects-먼작귀-인형뽑기",
          title: '먼작귀 인형뽑기',
          description: "A claw machine simulator built with Three.js and the Rapier physics engine.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/claw-machine.html";
            },},{id: "projects-misc",
          title: 'misc.',
          description: "Small interactive demos and side projects.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/misc/";
            },},{id: "projects-interactive-mlp",
          title: 'Interactive MLP',
          description: "A small MLP you can train in the browser on MNIST and synthetic data, with a live loss landscape.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mlp.html";
            },},{id: "projects-pathos",
          title: 'PathOs',
          description: "Pathology Optimal Efficient Segmentation Tool Based on Human-in-the-loop Strategy",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pathos.html";
            },},{id: "projects-sgbt-stream-visualizer",
          title: 'SGBT Stream Visualizer',
          description: "Watch Streaming Gradient Boosted Trees grow and replace trees on data streams with concept drift.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sgbt.html";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("https://docs.google.com/document/d/1u5ZOumfnOU6sw_Ljsl99DYPOpv1tkxqGdI3NeTzM4X0/edit?usp=sharing", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%61%6E.%6A%75%6E%67@%6B%61%69%73%74.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/hkjung1123", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=yGVBIPUAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
