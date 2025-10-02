import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-6">
            <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
            <p className="mb-6 text-center">
                I would love to hear from you! Please fill out the form below to get in touch.
            </p>
            <ContactForm />
        </div>
    );
};

export default Contact;