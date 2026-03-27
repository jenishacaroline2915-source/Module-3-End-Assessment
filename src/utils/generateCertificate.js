import { jsPDF } from "jspdf";

export function generateCertificate(userName, courseTitle) {
  const doc = new jsPDF("landscape");

 
  doc.setFillColor(240, 240, 240);
  doc.rect(0, 0, 300, 200, "F");


  doc.setFont("helvetica", "bold");
  doc.setFontSize(30);
  doc.text("Certificate of Completion", 150, 40, { align: "center" });


  doc.setFontSize(22);
  doc.text(userName, 150, 80, { align: "center" });


  doc.setFontSize(16);
  doc.text(`has successfully completed`, 150, 100, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.text(courseTitle, 150, 115, { align: "center" });

  
  doc.setFontSize(12);
  doc.text(
    `Date: ${new Date().toLocaleDateString()}`,
    150,
    140,
    { align: "center" }
  );


  doc.text("Instructor Signature", 230, 170);


  doc.save(`${courseTitle}_certificate.pdf`);
}