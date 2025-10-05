import React, { Fragment } from "react";
import styles from './SkillInfo.module.css';

import html from '../../assets/html.png';
import css from '../../assets/css.jpg';
import javascript from '../../assets/javascript.jpg';
import corejava from '../../assets/corejava.png';
import python from '../../assets/python.png';
import cProgramming from '../../assets/cprogramming.png';
import mysql from '../../assets/mysql.png';
import angular from '../../assets/angular.png';
import react from '../../assets/react.png';
import django from '../../assets/django.png';
import nodejs from '../../assets/nodejs.jpg';
import expressjs from '../../assets/expressjs.png';
import jquery from '../../assets/jquery.png';
import postgresql from '../../assets/postgresql.png';
import bootstrap from '../../assets/bootstrap.jpeg';
import aws from '../../assets/aws.jpg';
import microsoftOffice from '../../assets/microsoftOffice.png';
import firebase from '../../assets/firebase.png';
import git from '../../assets/git.png';
import problemSolving from '../../assets/problemSolving.jpg';
import teamwork from '../../assets/teamwork.png';
import timeManagement from '../../assets/timeManagement.jpg';
import documentation from '../../assets/documentation.png';
import engagingPresentation from '../../assets/engagingPresentation.png';
import adaptability from '../../assets/adaptability.jpg';

function SkillInfo(props) {
    const skills_description_array = [
        {
            skill: 'HTML',
            logo: html,
            description: 'HTML5 structures the foundation of every webpage, providing semantic tags for clarity and accessibility. It enhances multimedia integration and forms the backbone of all modern web interfaces.'
        },
        {
            skill: 'CSS',
            logo: css,
            description: 'CSS (Cascading Style Sheets) defines the visual appearance of web pages. It allows responsive layouts, animations, and consistent design across different screen sizes.'
        },
        {
            skill: 'JavaScript',
            logo: javascript,
            description: 'JavaScript enables interactivity and logic in websites. It handles DOM manipulation, API interactions, and real-time updates for a smooth user experience.'
        },
        {
            skill: 'Core Java',
            logo: corejava,
            description: 'Core Java focuses on object-oriented programming, covering collections, multithreading, and exception handling—essential for building scalable backend systems.'
        },
        {
            skill: 'Python',
            logo: python,
            description: 'Python is known for its simplicity and versatility. It’s widely used in backend web development, data analytics, AI, and automation due to its vast library support.'
        },
        {
            skill: 'C Programming',
            logo: cProgramming,
            description: 'C provides low-level control over hardware and memory. It’s a foundational language used for system programming, embedded systems, and compiler design.'
        },
        {
            skill: 'MySQL',
            logo: mysql,
            description: 'MySQL is a relational database system known for reliability and performance. It supports structured data management through SQL queries and relationships.'
        },
        {
            skill: 'PostgreSQL',
            logo: postgresql,
            description: 'PostgreSQL is a powerful, open-source object-relational database system known for its advanced features, ACID compliance, and support for JSON, triggers, and stored procedures.'
        },
        {
            skill: 'Angular',
            logo: angular,
            description: 'Angular is a TypeScript-based framework for building scalable, single-page applications. It provides two-way data binding, dependency injection, and modular architecture.'
        },
        {
            skill: 'React',
            logo: react,
            description: 'React is a component-based JavaScript library used for creating fast and interactive user interfaces. It uses a virtual DOM to enhance performance.'
        },
        {
            skill: 'Django',
            logo: django,
            description: 'Django is a Python web framework that emphasizes rapid development and clean design. It provides ORM, authentication, and admin tools out-of-the-box, ensuring secure and scalable applications.'
        },
        {
            skill: 'Node.js',
            logo: nodejs,
            description: 'Node.js is a runtime that lets developers run JavaScript on the server side. It’s ideal for scalable network applications, real-time APIs, and microservices.'
        },
        {
            skill: 'Express.js',
            logo: expressjs,
            description: 'Express.js is a lightweight web framework for Node.js that simplifies backend development by handling routing, middleware, and RESTful API creation efficiently.'
        },
        {
            skill: 'Bootstrap',
            logo: bootstrap,
            description: 'Bootstrap is a CSS framework that accelerates front-end development with responsive design, prebuilt components, and an intuitive grid system.'
        },
        {
            skill: 'jQuery',
            logo: jquery,
            description: 'jQuery is a fast, lightweight JavaScript library that simplifies DOM manipulation, event handling, and AJAX requests, making legacy projects easier to manage.'
        },
        {
            skill: 'AWS',
            logo: aws,
            description: 'Amazon Web Services (AWS) is a cloud platform offering scalable computing, storage, and database solutions. It supports modern app deployment with services like EC2, S3, and Lambda.'
        },
        {
            skill: 'Microsoft Office',
            logo: microsoftOffice,
            description: 'Microsoft Office enhances productivity through applications like Word, Excel, and PowerPoint—widely used for documentation, analysis, and presentations.'
        },
        {
            skill: 'Firebase',
            logo: firebase,
            description: 'Firebase is a Google platform offering real-time databases, authentication, hosting, and analytics—ideal for rapid web and mobile app development.'
        },
        {
            skill: 'Git',
            logo: git,
            description: 'Git is a distributed version control system enabling collaboration and change tracking in codebases. It’s an essential tool for modern software development workflows.'
        },
        {
            skill: 'Problem Solving',
            logo: problemSolving,
            description: 'Problem-solving involves analyzing challenges, identifying patterns, and implementing logical solutions—a key skill in every phase of software development.'
        },
        {
            skill: 'Teamwork',
            logo: teamwork,
            description: 'Teamwork emphasizes collaboration and communication among members to achieve common goals, essential for effective software development.'
        },
        {
            skill: 'Time Management',
            logo: timeManagement,
            description: 'Time management ensures efficient task prioritization and productivity. It’s vital for meeting project deadlines and maintaining code quality.'
        },
        {
            skill: 'Documentation',
            logo: documentation,
            description: 'Documentation provides clear technical guidance for developers and end-users, ensuring maintainability and ease of understanding for complex projects.'
        },
        {
            skill: 'Engaging Presentation',
            logo: engagingPresentation,
            description: 'An engaging presentation effectively communicates technical concepts using visuals and structured flow, keeping the audience informed and attentive.'
        },
        {
            skill: 'Adaptability',
            logo: adaptability,
            description: 'Adaptability allows smooth adjustment to new technologies, tools, and environments—a core trait for continuous learning in tech.'
        }
    ];

    const selectedSkillInfo = skills_description_array.find(
        (skill_description) => skill_description.skill === props.selectedSkill
    );

    return (
        <Fragment>
            {!selectedSkillInfo && (
                <h2 className={styles.no_skill_selected_content}>Select a Skill to know about it</h2>
            )}
            {selectedSkillInfo && (
                <div className={styles.skillinfo_container}>
                    <div className={styles['skillinfo_image-container']}>
                        <img src={selectedSkillInfo.logo} alt="language_logo" />
                    </div>
                    <div className={styles['skillinfo_description-container']}>
                        <p>{selectedSkillInfo.description}</p>
                    </div>
                </div>
            )}
        </Fragment>
    );
}

export default SkillInfo;
