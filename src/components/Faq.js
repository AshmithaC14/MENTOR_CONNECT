import React from 'react';

const Faq = () => {
    const containerStyle = {
        backgroundColor: '#f0f8ff',
        padding: '20px',
        border: '1px solid #005a8b',
        borderRadius: '5px',
        maxWidth: '800px',
        margin: '0 auto'
    };

    const headingStyle = {
        color: '#005a8b',
        fontSize: '24px',
        marginBottom: '20px'
    };

    const itemStyle = {
        marginBottom: '20px'
    };

    const questionStyle = {
        fontWeight: 'bold',
        color: '#333',
        fontSize: '18px'
    };

    const paragraphStyle = {
        margin: '5px 0 10px 0',
        color: '#555'
    };

    const listStyle = {
        listStyleType: 'circle',
        paddingLeft: '20px',
        margin: '5px 0 10px 0'
    };

    const listItemStyle = {
        color: '#555',
        marginBottom: '5px'
    };

    return (
        <div style={containerStyle}>
            <h2 style={headingStyle}>FAQ</h2>

            <div style={itemStyle}>
                <h3 style={questionStyle}>1. What is Mentor Connect?</h3>
                <p style={paragraphStyle}>Mentor Connect is a platform designed to facilitate mentorship relationships, connecting mentors with mentees based on expertise, interests, and career goals.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>2. How does the Mentor Connect program work?</h3>
                <p style={paragraphStyle}>Mentor Connect matches mentors and mentees through an onboarding process, allowing them to set goals, communicate, and track progress over time.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>3. Who can be a mentor?</h3>
                <ul style={listStyle}>
                    <li style={listItemStyle}>5 or more years experience in a technical risk or management role</li>
                    <li style={listItemStyle}>Full-time role in a risk capacity</li>
                    <li style={listItemStyle}>Risk specialty experience helpful</li>
                </ul>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>4. Who can be a mentee?</h3>
                <ul style={listStyle}>
                    <li style={listItemStyle}>3 years or more in the risk industry or 5 years or more in microfinance, <em>or</em></li>
                    <li style={listItemStyle}>Full-time employment in a risk role</li>
                    <li style={listItemStyle}>PRMIA Sustaining or RIM membership required to participate</li>
                </ul>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>5. I am a student, can I participate in the program?</h3>
                <p style={paragraphStyle}>If you meet the criteria of being a full-time employee in risk or at least 3 years experience, you may participate as long as you are a Sustaining member of PRMIA. If you are currently not employed in a risk role, you may not participate.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>6. What is involved in the enrollment process?</h3>
                <p style={paragraphStyle}>You will begin by reading our confidentiality agreement to understand that we do not share any information gathered during the registration, other than necessary information shared between mentors and mentees.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>7. Where do I start when becoming a mentor?</h3>
                <p style={paragraphStyle}>Here is a great guide to Starting Strong as a Mentor.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>8. Will PRMIA know what the mentor and mentee speak about?</h3>
                <p style={paragraphStyle}>No, that is confidential information shared between the mentor and mentee. During the process, you will be asked to take a satisfaction survey, and will have various “check-ins” to make sure the program is meeting your expectations.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>9. Why do I need to complete the profile?</h3>
                <p style={paragraphStyle}>The mentor/mentee relationship is one where confidence and trust are essential to make it work. Sharing information is critical to make the relationship work.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>10. How long does the relationship last?</h3>
                <p style={paragraphStyle}>The program typically operates on a 9-month cycle, but mentors can choose any length of time that makes the most sense. If at the end of the 9-month program you wish to continue, that is not an issue.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>11. What if it is not working?</h3>
                <p style={paragraphStyle}>During the process, you can contact the system admin and request a new relationship or to end a mentoring program. We understand that sometimes the mentor and mentee don’t connect, and the system is designed to offer alternatives quickly to make sure both the mentee and mentor needs are being met.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>12. Does the program handle meeting logistics?</h3>
                <p style={paragraphStyle}>No. The program is designed to connect mentor and mentee to get the ball rolling. Discussions, calendar appointments, tasks, and anything else involved with the mentor and mentee relationship utilize your existing/preferred communication tools. We will check in with you to make sure you are progressing as needed, but this is your responsibility with your partner to make the best use of your relationship.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>13. How many hours will I need to commit?</h3>
                <p style={paragraphStyle}>Most mentoring contacts are about an hour per month, but the actual time commitment for preparation, discussion, homework, and other tasks may vary. Remember, this is a program that provides one-on-one expert advice – this will be one of the most valuable relationships you will experience in your professional career. If you are a mentee, take advantage of this opportunity and get as much as you can from it.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>14. What if I find it is taking too much time?</h3>
                <p style={paragraphStyle}>Communication is the key to a good mentoring program. Make sure that your mentoring partner knows about things going on in your life that are impacting your time. Most often, you will find your partner will accommodate your needs. If not, we can match you to a new mentor or mentee.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>15. Can I stop at any time?</h3>
                <p style={paragraphStyle}>Yes. It is always suggested to connect with your partner to make sure you are both on the same page before you decide it is time to end. If the program is not working for you based on your match, we highly recommend you ask for a new match. If time is an issue, you might be wise to postpone your mentoring to a later date. The program administrator can freeze your profile at any time and you can start up again when you feel it is appropriate. You may also remove yourself from the program as well.</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>16. Who do I contact for help?</h3>
                <p style={paragraphStyle}>mentoring@prmia.org or call 651-204-3070</p>
            </div>

            <div style={itemStyle}>
                <h3 style={questionStyle}>17. Can I choose to find a mentor within my own company?</h3>
                <p style={paragraphStyle}>Yes. Make sure you note that on your notes for the program administrator. If there is no one from your company in the system, understand that a match cannot occur.</p>
            </div>
        </div>
    );
};

export default Faq;
