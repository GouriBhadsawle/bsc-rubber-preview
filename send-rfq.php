<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $to = "qms@bscrubber.co.in, chetan3557@gmail.com";

    $name     = htmlspecialchars(strip_tags(trim($_POST['name'] ?? '')));
    $company  = htmlspecialchars(strip_tags(trim($_POST['company'] ?? '')));
    $email    = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $phone    = htmlspecialchars(strip_tags(trim($_POST['phone'] ?? '')));
    $product  = htmlspecialchars(strip_tags(trim($_POST['product'] ?? '')));
    $material = htmlspecialchars(strip_tags(trim($_POST['material'] ?? 'Not Specified')));
    $quantity = htmlspecialchars(strip_tags(trim($_POST['quantity'] ?? 'Not Specified')));
    $message  = htmlspecialchars(strip_tags(trim($_POST['message'] ?? '')));

    if (empty($name) || empty($company) || !filter_var($email, FILTER_VALIDATE_EMAIL) || empty($phone) || empty($product) || empty($message)) {
        echo "<script>alert('Please fill all required fields correctly.'); window.history.back();</script>";
        exit;
    }

    $subject = "New Website RFQ: $product ($company)";

    $body = "New Quotation Inquiry from BSC Rubber Industries Website:\n\n"
          . "Name: $name\n"
          . "Company: $company\n"
          . "Email: $email\n"
          . "Phone: $phone\n"
          . "Product / Part: $product\n"
          . "Material: $material\n"
          . "Est. Annual Qty: $quantity\n\n"
          . "Message / Specs:\n$message\n";

    $boundary = md5(uniqid(time(), true));
    $headers  = "From: BSC Rubber Website <noreply@bscrubber.co.in>\r\n"
              . "Reply-To: $email\r\n"
              . "MIME-Version: 1.0\r\n"
              . "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

    $email_message = "--$boundary\r\n"
                   . "Content-Type: text/plain; charset=UTF-8\r\n\r\n"
                   . $body . "\r\n";

    // Attachment validation (Max 5MB & safe CAD/Image/PDF formats)
    if (isset($_FILES['drawing']) && $_FILES['drawing']['error'] !== UPLOAD_ERR_NO_FILE) {
        if ($_FILES['drawing']['error'] !== UPLOAD_ERR_OK) {
            echo "<script>alert('File upload error. Please ensure file size is under 5MB.'); window.history.back();</script>";
            exit;
        }

        $max_size = 5 * 1024 * 1024; // 5 MB
        $allowed_ext = ['pdf', 'jpg', 'jpeg', 'png', 'step', 'stp', 'dwg'];
        $file_name = basename($_FILES['drawing']['name']);
        $file_ext  = strtolower(pathinfo($file_name, PATHINFO_EXTENSION));

        if ($_FILES['drawing']['size'] > $max_size) {
            echo "<script>alert('Attachment exceeds 5MB limit. Please upload a smaller file or email directly to qms@bscrubber.co.in.'); window.history.back();</script>";
            exit;
        }

        if (!in_array($file_ext, $allowed_ext, true)) {
            echo "<script>alert('Invalid file type. Allowed formats: PDF, JPG, PNG, STEP, STP, DWG.'); window.history.back();</script>";
            exit;
        }

        $file_tmp     = $_FILES['drawing']['tmp_name'];
        $file_content = chunk_split(base64_encode(file_get_contents($file_tmp)));

        $email_message .= "--$boundary\r\n"
                        . "Content-Type: application/octet-stream; name=\"$file_name\"\r\n"
                        . "Content-Transfer-Encoding: base64\r\n"
                        . "Content-Disposition: attachment; filename=\"$file_name\"\r\n\r\n"
                        . $file_content . "\r\n";
    }

    $email_message .= "--$boundary--";

    if (mail($to, $subject, $email_message, $headers)) {
        echo "<script>alert('Thank you! Your RFQ has been sent to BSC Rubber Industries.'); window.location.href='contact.html';</script>";
    } else {
        echo "<script>alert('Submission failed on server. Please contact us directly on WhatsApp (+91 91759 24404) or email qms@bscrubber.co.in.'); window.location.href='contact.html';</script>";
    }
} else {
    header("Location: contact.html");
    exit;
}
?>