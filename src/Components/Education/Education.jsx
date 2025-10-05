import React from 'react';
import styles from './Education.module.css';
import sriRamachandraImage from '../../assets/ramachandra.png';
import donBoscoImage from '../../assets/donbosco.png';
import certificateImage1 from '../../assets/DCACertificate.jpeg';
import certificateImage2 from '../../assets/spellBee.jpg';
import altruistyImage from '../../assets/altruisty.jpeg'; // Altruisty logo
import ediiImage from '../../assets/edii.png'; // EDII-TN logo
import ediiCertificate from '../../assets/ediiCertificate.jpg'; // EDII-TN certificate
import altruistyCertificate from '../../assets/altruistyCertificate.png'; // Altruisty certificate

function Education() {
    const openFile = (fileSrc) => {
        window.open(fileSrc, '_blank');
    };

    return (
        <div>
            {/* ---------- MAIN HEADING ---------- */}
            <h2 className={styles.education_heading}>Education and Experience</h2>

            {/* ---------- INTERNSHIPS SECTION ---------- */}
            <div className={styles.container}>
                <h2>Internships</h2>
                <div className={styles.cards}>
                    {/* EDII-TN on the LEFT */}
                    <div className={styles.card}>
                        <img src={ediiImage} alt="EDII-TN Guindy" />
                        <div className={styles.cardContent}>
                            <h3>EDII-TN, Guindy, Chennai</h3>
                            <p><strong>Role:</strong> Full Stack Development Intern</p>
                            <p><strong>Duration:</strong> Nov 2024 – Apr 2025</p>
                            <p><strong>Tech Stack:</strong> Python, Django, REST APIs, MySQL, HTML, Bootstrap, JavaScript, Git, Github</p>
                            <p>Built full-stack apps using Django ORM and async views for high-throughput operations, optimized queries, and designed normalized schemas to improve database performance.</p>
                            <button
                                className={styles.button}
                                onClick={() => openFile(ediiCertificate)}
                            >
                                View Certificate
                            </button>
                        </div>
                    </div>

                    {/* Altruisty on the RIGHT */}
                    <div className={styles.card}>
                        <img src={altruistyImage} width={300} height={300} alt="Altruisty Innovations Pvt. Ltd." />
                        <div className={styles.cardContent}>
                            <h3>Altruisty Innovations Pvt. Ltd.</h3>
                            <p><strong>Role:</strong> Full Stack Development Intern</p>
                            <p><strong>Duration:</strong> July 2024 – Nov 2024</p>
                            <p><strong>Tech Stack:</strong> React, Django, JSX, Bootstrap, JavaScript, MySQL, Git, GitHub</p>
                            <p>Developed scalable microservices using Django REST framework and React components. Improved modularity and UI responsiveness through state management using React Context API.</p>
                            <button
                                className={styles.button}
                                onClick={() => openFile(altruistyCertificate)}
                            >
                                View Certificate
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* ---------- EDUCATION SECTION ---------- */}
            <div className={styles.container}>
                <h2>Education</h2>
                <div className={styles.cards}>
                    <div className={styles.card}>
                        <img src={sriRamachandraImage} alt="Sri Ramachandra Institute" />
                        <div className={styles.cardContent}>
                            <h3>Sri Ramachandra Institute of Higher Education and Research</h3>
                            <p>B.Sc. (Hons.) Computer Science (Artificial Intelligence and Data Analytics)</p>
                            <p>CGPA: 8.92</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <img src={donBoscoImage} alt="Don Bosco School" />
                        <div className={styles.cardContent}>
                            <h3>Don Bosco Matriculation Higher Secondary School</h3>
                            <p>HSC: 93.22%</p>
                            <p>SSLC: 90.8%</p>
                        </div>
                    </div>
                </div>

                {/* ---------- CERTIFICATES SECTION ---------- */}
                <div className={styles.certificates}>
                    <h2>Certificates</h2>
                    <div className={styles.cards}>
                        <div className={styles.card}>
                            <h3>Diploma in Computer Application</h3>
                            <p>Completed a comprehensive course on computer applications covering various software and programming languages.</p>
                            <p>Acquired skills in MS Office, Internet, and basic programming.</p>
                            <p>Enhanced technical abilities and proficiency in computer applications.</p>
                            <button className={styles.button} onClick={() => openFile(certificateImage1)}>View Certificate</button>
                        </div>
                        <div className={styles.card}>
                            <h3>Spell Bee International</h3>
                            <p>Participated in the Spell Bee competition, showcasing excellent spelling and vocabulary skills among peers.</p>
                            <p>Demonstrated excellent spelling and vocabulary skills.</p>
                            <p>Achieved a high rank among participants.</p>
                            <button className={styles.button} onClick={() => openFile(certificateImage2)}>View Certificate</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Education;
