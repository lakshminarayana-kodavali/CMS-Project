package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.EmailRequest;
import com.example.demo.service.EmailService;

@RestController
@CrossOrigin("*")
public class EmailController {

    @Autowired
    private EmailService emailService;
    
    @PostMapping("/send-email")
    public ResponseEntity<String> sendEmail(@RequestBody EmailRequest emailRequest) {
        emailService.sendEmail(emailRequest.getTo(), emailRequest.getSubject(), emailRequest.getBody());
        return ResponseEntity.ok("Email sent successfully!");
    }
}

//=============To run from browser===============================

//http://localhost:9096/send-email?to=recipient@example.com&subject=Test&body=Hello, this is a test email!
//    @GetMapping("/send-email")
//    public String sendEmail(@RequestParam String to, 
//                            @RequestParam String subject, 
//                            @RequestParam String body) {
//        emailService.sendEmail(to, subject, body);
//        return "Email sent successfully!";
//    }

//======To send mail with attachments=========================

//import org.springframework.mail.javamail.MimeMessageHelper;
//import javax.mail.internet.MimeMessage;
//
//public void sendHtmlEmail(String to, String subject, String htmlBody) throws Exception {
//    MimeMessage mimeMessage = mailSender.createMimeMessage();
//    MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true);
//    helper.setTo(to);
//    helper.setSubject(subject);
//    helper.setText(htmlBody, true); // true indicates HTML
//    helper.setFrom("your-email@gmail.com");
//    mailSender.send(mimeMessage);
//}
