
import { Contact } from "../models/contact.js";
import { sendMail } from "../services/sendMail.js";

export const createContact = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, subject, message } = req.body;

    // validation
    if (!firstName || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Required fields: firstName, email, and message",
      });
    }

    // ✅ save to DB
    const contact = await Contact.create({
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
    });

    //Send confirmation email to USER
    await sendMail({
      to: email,
      subject: "We received your message",
      text: `Hi ${firstName}, we received your message.`,
      html: `
        <p>Hi <b>${firstName}</b>,</p>
        <p>Thanks for contacting us. Our team will reply shortly.</p>
      `,
    });

    //Send email to ADMIN
    await sendMail({
      to: process.env.ADMIN_EMAIL,
      subject: "New Contact Message Received",
      text: `
        Name: ${firstName} ${lastName || ""}
        Email: ${email}
        Phone: ${phone || "N/A"}
        Subject: ${subject || "N/A"}
        Message: ${message}
      `,
      html: `
        <h3>New Contact Message</h3>
        <p><b>Name:</b> ${firstName} ${lastName || ""}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || "N/A"}</p>
        <p><b>Subject:</b> ${subject || "N/A"}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    });

    //final response
    res.status(201).json({
      success: true,
      message: "Message sent successfully",
      data: contact,
    });

  } catch (error) {
    console.error("Create contact error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};


export const getAllContacts = async (req, res) => {
  try{
  const contacts = await Contact.find(). sort({ createdAt: -1 });
  res.status(200).json({
    message:"All Contact Messages",
    result:contacts
  })
}catch(error){
  console.log("Error in getting contacts form")
res.status(400).json({
      message: "Error Occured in reading messages!!",
      error:error.message
    });
}
}
export const getContactById = async (req, res) => {
    try {
        const id = req.params.id

        const data = await Contact.findById(id)

        res.status(200).json({
            message: "Contact fetched by id successfully",
            result:data
        });


    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch contact by id",
            error: error.message
        });

    }
}

// reply /update the messages to the user
export const replyContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { reply } = req.body;

    //validation
    if (!reply) {
      return res.status(400).json({
        success: false,
        message: "Reply message is required",
      });
    }

    //find contact
    const contact = await Contact.findById(id);

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact message not found",
      });
    }

    //update DB
    // contact.reply = reply;
    // contact.status = "replied";
    // await contact.save();

    //send reply email to USER
    await sendMail({
      to: contact.email,
      subject: "Reply to your message",
      text: reply,
      html: `
        <p>Hi <b>${contact.firstName}</b>,</p>
        <p>${reply}</p>
        <br />
        <p>Regards,</p>
        <p><b>ROBOTICS Support Team</b></p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Reply sent successfully",
    });

  } catch (error) {
    console.error("Reply error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send reply",
      error: error.message,
    });
  }
};

// for deleting messages
export const deleteContact = async (req, res) => {
  try {
    const contacts= await Contact.findByIdAndDelete(req.params.id);

    if (!contacts) {
      return res.status(400).json({
        success: false,
        message: "Contact message not found"
      });
    }

    res.json({
      success: true,
      message: "Contact message deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to delete contact message",
      error: error.message
    });
  }
};
