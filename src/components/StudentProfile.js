import React, { useState } from 'react'
import studentProfile from '../assets/datas/student'
import FriendList from './FriendList';

const StudentProfile = () => {
    const { fullName, avatar, studentId, className, subject, isOnline } = studentProfile;

    const [online, setOnline] = useState(isOnline);
    const handleStatusToggle = () => {
        setOnline(!online)
    }
    return (
        <div className="profile-page">
            <div className="profile-wrapper">
                {/* Chia 2 cột */}
                <section className="profile-header-card">
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div className="avatar-frame">
                            <img src={avatar} alt={fullName} className="avatar-img" />
                            {isOnline && <span className="status-dot" title="Online" />}
                        </div>
                    </div>

                    <div>
                        <h1 className="student-name">{fullName}</h1>
                        <p className="student-subtitle">Student profile card</p>
                        <p className="student-id" style={{ fontWeight: 'bold' }}>Student ID:
                            <span style={{ fontWeight: 'normal' }}> {`${studentId}`}</span>
                        </p>
                    </div>
                </section>

                <section className="profile-information-card">
                    <h3>Information</h3>
                    <p className="info-value">
                        {`${fullName} (${studentId}) - class ${className} subject ${subject}`}
                    </p>
                    <p style={{ fontWeight: 'bold' }}>Class:
                        <span style={{ fontWeight: 'normal' }}> {`${className}`}</span>
                    </p>
                    <p style={{ fontWeight: 'bold' }}>Subject:
                        <span style={{ fontWeight: 'normal' }}> {`${subject}`}</span>
                    </p>
                </section>

                <section className="profile-hobbies-card">
                    <h3>Hobbies</h3>
                    {studentProfile.hobbies.map((item, index) => (
                        <span key={index} style={{ padding: '0 10px' }}>{item}</span>
                    ))}
                </section>

                <section className="profile-hobbies-card">
                    <h3>Current Student Status</h3>
                    {online ?
                        <p style={{ fontWeight: 'bold', padding: '0 10px' }}>Online
                            <span style={{ fontWeight: 'normal' }}> - Student is available now</span>
                        </p> :
                        <p style={{ fontWeight: 'bold', padding: '0 10px' }}>Offline
                            <span style={{ fontWeight: 'normal' }}> - Student is not available now</span>
                        </p>
                    }
                    <button onClick={handleStatusToggle}>
                        {online ? 'Swith to Offline' : 'Switch to Online'}
                    </button>
                </section>

                <FriendList />
            </div >
        </div >
    );
};

export default StudentProfile;