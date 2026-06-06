const app = document.querySelector('#app');

app.innerHTML = `
    <section id="intro">
        <h1>Hello, I'm Siri Skarsvåg. Welcome to my portfolio!</h1>
        <p>I'm a front-end developement student with a passion for creating structured and user-friendly websites. This portfolio showcases my projects, skills, and experience in web development.</p>
        <p>Feel free to explore my projects and learn more about my journey as a web developer. If you have any questions or would like to connect, please don't hesitate to reach out!</p>
    </section>

    <section id="projects">
        <h2>Projects</h2>

        <div class="project-grid">
            <article class="project">
                <a href="https://siriskarsvag.github.io/html-css-skarsvaag/">
                    <img src="assets/images/rainydaysHTML.jpg" alt="Screenshot of Rainy Days project" />
                </a>
                <h3>Project 1: Rainy Days</h3>
                <p>An online store for rain jackets for outdoor lifestyle enthusiasts. Project was built using HTML and CSS only.</p>
                <div class="links">
                    <a href="https://github.com/Siriskarsvag/html-css-skarsvaag" target="_blank">View on GitHub</a>
                    <a href="https://siriskarsvag.github.io/html-css-skarsvaag/" target="_blank">View Live</a>
                </div>
            </article>

            <article class="project">
                <a href="https://siriskarsvag.github.io/Semeter-Project1-Siriskarsvag/">
                    <img src="assets/images/SemesterProject1.jpg" alt="Screenshot of Semester Project 1" />
                </a>
                <h3>Project 2: Semester Project 1</h3>
                <p>A informational website for a community science museum. Project was origianally built using HTML and CSS only.</p>
                <div class="links">
                    <a href="https://github.com/Siriskarsvag/Semeter-Project1-Siriskarsvag" target="_blank">View on GitHub</a>
                    <a href="https://siriskarsvag.github.io/Semeter-Project1-Siriskarsvag/" target="_blank">View Live</a>
                </div>
            </article>

            <article class="project">
                <a href="https://siriskarsvag.github.io/rainydays-js/">
                    <img src="assets/images/JavaScript1.jpg" alt="Screenshot of JavaScript 1 project" />
                </a>
                <h3>Project 3: Javascript 1</h3>
                <p>Online store for rainydays. First project using JavaScript and API integration. The store is built with HTML, CSS and JavaScript.</p>
                <div class="links">
                    <a href="https://github.com/Siriskarsvag/rainydays-js" target="_blank">View on GitHub</a>
                    <a href="https://siriskarsvag.github.io/rainydays-js/" target="_blank">View Live</a>
                </div>
            </article>
        </div>

    </section>

    <section class="about-documents">
        <div id="about">
            <h2>About Me</h2>
            <p>I'm a front-end developement student at Noroff School of Technology and Digital Media. Through my studies, I've worked on various projects that have allowed me to develop my skills in HTML, CSS, JavaScript, API integration, responsive design, and project planning. I'm passionate about creating structured and user-friendly websites that provide a great user experience. I'm eager to learn new technologies and improve my skills as a web developer.</p>
        </div>

        <div id="documents">
            <h2>Documents</h2>
            <div class="links">
                <a href="./assets/Siri-Skarsvag-CV.pdf" target="_blank"> CV / Resume </a>
                <a href="./assets/Siri_Skarsvag_Cover_Letter.pdf" target="_blank">Cover Letter</a>
            </div>
        </div>
    </section>

`;

