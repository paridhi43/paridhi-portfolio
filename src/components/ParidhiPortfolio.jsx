
import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from './ui/card.jsx'
import { Button } from './ui/button.jsx'

export default function ParidhiPortfolio(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <header className="max-w-5xl mx-auto px-6 pt-16 pb-10 text-center">
        <motion.h1
          initial={{opacity:0, y: -10}} animate={{opacity:1, y:0}} transition={{duration:0.5}}
          className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900"
        >
          Paridhi Nagori
        </motion.h1>
        <p className="mt-3 text-gray-600">
          Software Engineer | Full-Stack Developer | IoT & AI Enthusiast
        </p>
        <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
          <Button asChild href="https://mail.google.com/mail/?view=cm&to=nagoriparidhi55@gmail.com" target="_blank">Email Me</Button>
          <Button asChild variant="outline" href="https://linkedin.com/in/paridhi-nagori-a67789282">LinkedIn</Button>
          <Button asChild variant="outline" href="https://github.com/paridhi43">GitHub</Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-6 pb-16">
        <Card className="md:col-span-2">
          <CardContent>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Professional Summary</h2>
            <p className="text-gray-700 leading-relaxed">
              Final-year B.E. Electronics & Telecommunication Engineering student (GPA 8.4) with experience in Python, Java, C,
              HTML, CSS and growing expertise in MERN. Built hardware-software projects with Arduino, IoT and Raspberry Pi,
              and software projects in ML and web. Strong problem-solving, communication and teamwork.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Skills</h2>
            <ul className="text-gray-700 list-disc list-inside space-y-1">
              <li>Python, Java, C, HTML, CSS, React, Node.js, Express.js, Bootstrap</li>
              <li>Databases: MySQL, MongoDB, SQLite</li>
              <li>Tools: Git, GitHub, VS Code, Postman</li>
              <li>Soft skills: Problem-Solving, Teamwork, Adaptability, Communication</li>
              <li>Languages: English, Hindi (learning Japanese & German)</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Education</h2>
            <div className="text-gray-700 space-y-2">
              <p><strong>B.E. Electronics & Telecommunication Engineering</strong><br/>
                St. Francis Institute of Technology, Borivali — <em>GPA 8.4</em> (Expected May 2026)
              </p>
              <p><strong>Class XII – CBSE</strong>, Podar International School — 74% (Jan 2022)</p>
              <p><strong>Class X – CBSE</strong>, Podar International School — 84% (Jan 2020)</p>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardContent>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Projects</h2>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="rounded-xl border border-gray-200 p-4">
                <div className="font-medium text-gray-900">Morse Code Detector</div>
                <p className="text-gray-700 text-sm mt-1">Digital circuit translating Morse signals into readable text in real time.</p>
              </li>
              <li className="rounded-xl border border-gray-200 p-4">
                <div className="font-medium text-gray-900">Smart Eye Blind Stick</div>
                <p className="text-gray-700 text-sm mt-1">Ultrasonic-based assistive device with audio feedback for safe navigation.</p>
              </li>
              <li className="rounded-xl border border-gray-200 p-4">
                <div className="font-medium text-gray-900">RFID-Based Door Lock</div>
                <p className="text-gray-700 text-sm mt-1">Arduino + RFID secure access control with unique card authentication.</p>
              </li>
              <li className="rounded-xl border border-gray-200 p-4">
                <div className="font-medium text-gray-900">IoT Health Monitoring System</div>
                <p className="text-gray-700 text-sm mt-1">Cloud-connected vital tracking with real-time alerts for anomalies.</p>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardContent>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Certifications</h2>
            <ul className="text-gray-700 list-disc list-inside space-y-1">
              <li>Google Python Programming – Coursera (In Progress, Expected Dec 2025)</li>
              <li>Full-Stack Web Development – Amazon (In Progress, Expected Dec 2025)</li>
              <li>MERN Stack Web Development – Project-Based Learning (Ongoing)</li>
            </ul>
          </CardContent>
        </Card>
      </main>

      <footer className="py-10 text-center text-sm text-gray-500">
        © 2025 Paridhi Nagori • Built with React, Tailwind & Framer Motion
      </footer>
    </div>
  )
}
