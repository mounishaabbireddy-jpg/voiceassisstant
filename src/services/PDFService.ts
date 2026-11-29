import { jsPDF } from 'jspdf';
import { ConversationRecord, PatientProfile } from '@/types';

export const PDFService = {
  generateConversationPDF(conversation: ConversationRecord, profile: PatientProfile): void {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 18;

    // Header Banner (Deep Green)
    doc.setFillColor(8, 123, 80);
    doc.rect(0, 0, pageWidth, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('AAROGYA MESA', 15, 14);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(221, 243, 229); // Soft Mint
    doc.text('Two-Way AI Healthcare Communication Platform | Your Voice, Your Health', 15, 22);

    y = 40;
    doc.setTextColor(19, 42, 32);
    doc.setFontSize(10);
    doc.text(`Date: ${new Date(conversation.createdAt).toLocaleString('en-IN')}`, 15, y);
    doc.text(`Record ID: ${conversation.id.slice(0, 12)}`, pageWidth - 65, y);
    y += 8;

    const addSectionTitle = (title: string) => {
      if (y > 265) {
        doc.addPage();
        y = 20;
      }
      doc.setFillColor(221, 243, 229); // Soft Mint
      doc.rect(14, y - 5, pageWidth - 28, 7, 'F');
      doc.setTextColor(8, 123, 80);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(title, 16, y);
      y += 7;
      doc.setTextColor(19, 42, 32);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
    };

    const addField = (label: string, value: string) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      const safeVal = value || 'Not provided';
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, 16, y);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(safeVal, pageWidth - 70);
      doc.text(lines, 62, y);
      y += Math.max(6, lines.length * 5) + 1;
    };

    addSectionTitle('PATIENT DETAILS');
    addField('Name', profile.name || 'Not provided');
    addField('Age / Gender', `${profile.age || 'Not provided'} / ${profile.gender || 'Not provided'}`);
    addField('Phone', profile.phone || 'Not provided');
    addField('Known Allergies', profile.allergies || 'Not provided');
    addField('Current Medications', profile.medications || 'Not provided');
    addField('Medical History', profile.conditions || 'Not provided');
    y += 3;

    addSectionTitle('ENGLISH PATIENT SUMMARY');
    const es = conversation.englishSummary;
    addField('Chief Concern', es.chiefConcern);
    addField('Symptoms Reported', es.symptomsReported);
    addField('Duration / Onset', es.durationOnset);
    addField('Severity', es.severity);
    addField('Associated Symptoms', es.associatedSymptoms);
    addField('Questions for Doctor', es.questionsForDoctor);
    y += 3;

    addSectionTitle('ORIGINAL STATEMENT & REGIONAL NOTE');
    doc.setFontSize(9);
    doc.setTextColor(120, 108, 131);
    doc.text(
      'Note: Standard PDF fonts do not render Indic scripts natively. Original statement preserved in app.',
      16,
      y
    );
    y += 6;
    doc.setTextColor(48, 36, 58);
    addField('Language', conversation.language.toUpperCase());
    addField('Organized English', conversation.organizedEnglish || 'Not provided');
    y += 3;

    if (conversation.doctorResponse && conversation.doctorResponse.approved) {
      const dr = conversation.doctorResponse;
      addSectionTitle('DOCTOR-APPROVED INSTRUCTIONS (SIMULATED DEMO)');
      addField('Doctor', `${dr.doctorName} (Demo)`);
      addField('Instructions (EN)', dr.instructions);
      addField('Precautions', dr.precautions || 'None specified');
      addField('Follow-Up Date', dr.followUpDate || 'Not specified');
      if (dr.medicines.length > 0) {
        dr.medicines.forEach((m, idx) => {
          addField(
            `Medicine ${idx + 1}`,
            `${m.name} | Dosage: ${m.dosage} | Timing: ${m.timing} | Duration: ${m.duration}`
          );
        });
      }
      addField('Notes', dr.notes || 'None');
    }

    // Footer Disclaimer
    const footerY = 282;
    doc.setDrawColor(16, 166, 106);
    doc.line(15, footerY - 5, pageWidth - 15, footerY - 5);
    doc.setFontSize(8);
    doc.setTextColor(120, 108, 131);
    doc.text(
      'DISCLAIMER: This is not a diagnosis or verified medical advice. Prototype for healthcare communication demo.',
      15,
      footerY
    );

    doc.save(`AarogyaMesa_Summary_${conversation.id.slice(0, 8)}.pdf`);
  },
};
