<?php 



use PHPMailer\PHPMailer\PHPMailer;

use PHPMailer\PHPMailer\Exception;



// Autoload if using Composer

require 'phpmailer/vendor/autoload.php';



$name = $_POST['name'];

$email = $_POST['email'];

$thema = $_POST['thema'];

$message = $_POST['message'];



$subject = "New query from $name";



$body = '<body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f4f4;">

			 

			 <table width="600" border="0" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="margin-top:20px; border-radius:6px; overflow:hidden;">

			  <tr>

				<td style="padding:25px; color:#333333; font-size:16px; line-height:1.5;">

							   

				  <table width="100%" border="1" cellspacing="0" cellpadding="8" style="border-collapse: collapse; border-color:#ddd;">

					<tr>

					  <td style="width:180px;"><strong>Vollstandiger Name</strong></td>

					  <td>'.$name.'</td>

					</tr>

					<tr>

					  <td><strong>E-Mail</strong></td>

					  <td>'.$email.'</td>

					</tr>

					<tr>

					  <td><strong>Betreff</strong></td>

					  <td>'.$thema.'</td>

					</tr>

					<tr>

					  <td><strong>Nachricht</strong></td>

					  <td>'.$message.'</td>

					</tr>

				  </table>

				</td>

			  </tr>

			</table>

			</body>';



$mail = new PHPMailer(true);



try {

    // Server settings

    $mail->isSMTP();                                            

    $mail->Host = "mail.tsprojects.net"; 

    $mail->Port = 25 ;

    $mail->SMTPAuth = true;

    $mail->Username   = 'demo@tsprojects.net';             

    $mail->Password   = '6g8c9bvzg5gs';                     

    $mail->SMTPSecure = false;

    $mail->SMTPAutoTLS = false; 

                     

    // Recipients

    $mail->setFrom('info@komplett-konzept.de', 'Paternoster');

    $mail->addAddress('info@komplett-konzept.de', $name); 
	

    // Content

    $mail->isHTML(true);                                

    $mail->Subject = $subject;

    $mail->Body    = $body;

    $mail->AltBody = '';



$mail->send();

    echo 'success'; exit;

} catch (Exception $e) {

    echo "Message could not be sent. Error: {$mail->ErrorInfo}"; exit;

}

?>