const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }
  
  async sendAttendanceNotification(studentEmail, studentName, courseName, status) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: studentEmail,
      subject: `Attendance Notification - ${courseName}`,
      html: `
        <p>Dear ${studentName},</p>
        <p>Your attendance for <strong>${courseName}</strong> has been marked as <strong>${status}</strong>.</p>
        <p>If you believe this is an error, please contact your faculty immediately.</p>
        <p>Best regards,<br>College Administration</p>
      `
    };
    
    await this.transporter.sendMail(mailOptions);
  }
  
  async sendTaskNotification(studentEmail, studentName, taskTitle, dueDate) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: studentEmail,
      subject: `New Task Assigned - ${taskTitle}`,
      html: `
        <p>Dear ${studentName},</p>
        <p>A new task <strong>${taskTitle}</strong> has been assigned to you.</p>
        <p>Due Date: ${new Date(dueDate).toLocaleDateString()}</p>
        <p>Please complete the task before the deadline.</p>
        <p>Best regards,<br>College Administration</p>
      `
    };
    
    await this.transporter.sendMail(mailOptions);
  }
}

module.exports = new EmailService();