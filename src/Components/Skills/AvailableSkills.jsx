import { Fragment, useState } from "react";
import styles from './AvailableSkills.module.css';
import SkillLevelBar from './SkillLevelBar';

function AvailableSkills(props) {
    const [selectedSkillType, setSelectedSkillType] = useState(0);

    const skills = [
        // ---------- PROGRAMMING LANGUAGES ----------
        [
            { id: 1, skill: "HTML", level: 90 },
            { id: 2, skill: 'CSS', level: 80 },
            { id: 3, skill: 'JavaScript', level: 70 },
            { id: 4, skill: 'Python', level: 90 },
            { id: 5, skill: 'Core Java', level: 90 },
            { id: 6, skill: 'C Programming', level: 75 }
        ],

        // ---------- FRAMEWORKS & LIBRARIES ----------
        [
            { id: 1, skill: 'React', level: 80 },
            { id: 2, skill: 'Angular', level: 70 },
            { id: 3, skill: 'Django', level: 90 },
            { id: 4, skill: 'Node.js', level: 75 },
            { id: 5, skill: 'Express.js', level: 75 },
            { id: 6, skill: 'Bootstrap', level: 80 },
            { id: 7, skill: 'jQuery', level: 65 }
        ],

        // ---------- DATABASES & TOOLS ----------
        [
            { id: 1, skill: 'MySQL', level: 85 },
            { id: 2, skill: 'PostgreSQL', level: 70 },
            { id: 3, skill: 'Firebase', level: 70 },
            { id: 4, skill: 'Git', level: 80 },
            { id: 5, skill: 'AWS', level: 65 },
            { id: 6, skill: 'Microsoft Office', level: 80 }
        ],

        // ---------- SOFT SKILLS ----------
        [
            { id: 1, skill: 'Problem Solving', level: 85 },
            { id: 2, skill: 'Teamwork', level: 80 },
            { id: 3, skill: 'Time Management', level: 90 },
            { id: 4, skill: 'Documentation', level: 75 },
            { id: 5, skill: 'Engaging Presentation', level: 85 },
            { id: 6, skill: 'Adaptability', level: 90 }
        ]
    ];

    const skillClickHandler = (skill) => {
        props.onSkillClick(skill);
    };

    const skillTypeClickHandler = (skill_number) => {
        setSelectedSkillType(skill_number);
        props.onSkillClick("");
    };

    const headings = [
        "Programming Languages",
        "Frameworks & Libraries",
        "Databases & Tools",
        "Soft Skills"
    ];

    return (
        <Fragment>
            {/* ---------- NAVIGATION BUTTONS ---------- */}
            <div className={styles.skilltype_navbar}>
                <button type="button" className={styles.skilltype__button} onClick={() => skillTypeClickHandler(0)}>Programming</button>
                <button type="button" className={styles.skilltype__button} onClick={() => skillTypeClickHandler(1)}>Frameworks</button>
                <button type="button" className={styles.skilltype__button} onClick={() => skillTypeClickHandler(2)}>Databases & Tools</button>
                <button type="button" className={styles.skilltype__button} onClick={() => skillTypeClickHandler(3)}>Soft Skills</button>
            </div>

            {/* ---------- SKILL SECTION ---------- */}
            {/* <h2 className={styles.skill_heading}>{headings[selectedSkillType]}</h2> */}
            {skills[selectedSkillType].map((skill) => {
                return (
                    <div key={skill.id}>
                        <SkillLevelBar skillDetails={skill} onSkillClick={skillClickHandler} />
                    </div>
                );
            })}
        </Fragment>
    );
}

export default AvailableSkills;
