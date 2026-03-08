import React, { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import './Certificate.css';

export default function Certificate({ studentName, courseName, completionDate, downloadOnly = false }) {
    const certRef = useRef(null);

    const completionDateFormatted = completionDate
        ? new Date(completionDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
        : new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    const completionTimeFormatted = completionDate
        ? new Date(completionDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        : '';

    const handleDownload = async () => {
        const element = certRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

            const filename = `BrightBytes_Certificate_${(studentName || 'Student').replace(/\s+/g, '_')}_${(courseName || 'Course').replace(/\s+/g, '_')}.pdf`;
            pdf.save(filename);
        } catch (err) {
            console.error('PDF generation error:', err);
        }
    };

    return (
        <div className="cert-wrapper">
            {!downloadOnly && (
                <div ref={certRef} className="certificate-view" id="certificate-printable">
                    <div className="cert-border">
                        <div className="cert-inner">
                            {/* Header */}
                            <div className="cert-header">
                                <div className="cert-logo">
                                    <div className="cert-logo-icon">BB</div>
                                    <span><span className="cert-bright">Bright</span><span className="cert-bytes">Bytes</span></span>
                                </div>
                                <div className="cert-platform-name">Learning Platform</div>
                            </div>

                            {/* Title */}
                            <div className="cert-title-section">
                                <div className="cert-subtitle">Certificate of Completion</div>
                                <div className="cert-divider" />
                                <p className="cert-certifies">This is to certify that</p>
                                <div className="cert-student-name">{studentName || 'Student Name'}</div>
                                <p className="cert-has-completed">has successfully completed the course</p>
                                <div className="cert-course-name">{courseName || 'Course Name'}</div>
                                <p className="cert-on">on the BrightBytes Learning Platform</p>
                            </div>

                            {/* Footer */}
                            <div className="cert-footer">
                                <div className="cert-date-block">
                                    <div className="cert-date-value">{completionDateFormatted}</div>
                                    {completionTimeFormatted && <div className="cert-time-value">{completionTimeFormatted}</div>}
                                    <div className="cert-date-label">Completion Date</div>
                                </div>
                                <div className="cert-seal">
                                    <div className="cert-seal-ring">
                                        <div className="cert-seal-inner">
                                            <div className="cert-seal-star">★</div>
                                            <div className="cert-seal-text">CERTIFIED</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="cert-signature-block">
                                    <div className="cert-signature">BrightBytes</div>
                                    <div className="cert-sig-line" />
                                    <div className="cert-sig-label">Authorized Signature</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {downloadOnly ? (
                <>
                    <div ref={certRef} className="certificate-view" id="certificate-printable" style={{ position: 'absolute', left: '-9999px', top: 0 }}>
                        <div className="cert-border">
                            <div className="cert-inner">
                                <div className="cert-header">
                                    <div className="cert-logo">
                                        <div className="cert-logo-icon">BB</div>
                                        <span><span className="cert-bright">Bright</span><span className="cert-bytes">Bytes</span></span>
                                    </div>
                                    <div className="cert-platform-name">Learning Platform</div>
                                </div>
                                <div className="cert-title-section">
                                    <div className="cert-subtitle">Certificate of Completion</div>
                                    <div className="cert-divider" />
                                    <p className="cert-certifies">This is to certify that</p>
                                    <div className="cert-student-name">{studentName || 'Student Name'}</div>
                                    <p className="cert-has-completed">has successfully completed the course</p>
                                    <div className="cert-course-name">{courseName || 'Course Name'}</div>
                                    <p className="cert-on">on the BrightBytes Learning Platform</p>
                                </div>
                                <div className="cert-footer">
                                    <div className="cert-date-block">
                                        <div className="cert-date-value">{completionDateFormatted}</div>
                                        {completionTimeFormatted && <div className="cert-time-value">{completionTimeFormatted}</div>}
                                        <div className="cert-date-label">Completion Date</div>
                                    </div>
                                    <div className="cert-seal">
                                        <div className="cert-seal-ring">
                                            <div className="cert-seal-inner">
                                                <div className="cert-seal-star">★</div>
                                                <div className="cert-seal-text">CERTIFIED</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cert-signature-block">
                                        <div className="cert-signature">BrightBytes</div>
                                        <div className="cert-sig-line" />
                                        <div className="cert-sig-label">Authorized Signature</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button className="btn btn-outline-orange" onClick={handleDownload} id="download-cert-btn">
                        ⬇ Download Certificate
                    </button>
                </>
            ) : (
                <div style={{ textAlign: 'center', marginTop: 16 }}>
                    <button className="btn btn-orange btn-lg" onClick={handleDownload} id="download-cert-btn-view">
                        ⬇ Download Certificate PDF
                    </button>
                </div>
            )}
        </div>
    );
}
