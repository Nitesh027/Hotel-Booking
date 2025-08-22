import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-signature": req.headers["svix-signature"],
      "svix-timestamp": req.headers["svix-timestamp"],
    };

    const payload = req.body; // raw Buffer
    const evt = await whook.verify(payload, headers);

    const { data, type } = evt;
    console.log("ℹ️ Webhook Event:", type, data);

    switch (type) {
      case "user.created": {
        const existingUser = await User.findById(data.id);
        if (!existingUser) {
          const userData = {
            _id: data.id,
            email: data.email_addresses[0]?.email_address || "no-email",
            username: `${data.first_name || ""} ${data.last_name || ""}`.trim() || "No Name",
            image: data.image_url || "",
          };
          const newUser = await User.create(userData);
          console.log("✅ User Created:", newUser);
        } else {
          console.log("ℹ️ User already exists:", existingUser._id);
        }
        break;
      }

      case "user.updated": {
        const userData = {
          email: data.email_addresses[0]?.email_address || "no-email",
          username: `${data.first_name || ""} ${data.last_name || ""}`.trim() || "No Name",
          image: data.image_url || "",
        };
        const updatedUser = await User.findByIdAndUpdate(data.id, userData, { new: true });
        console.log("✏️ User Updated:", updatedUser);
        break;
      }

      default:
        console.log("ℹ️ Unhandled event type:", type);
        break;
    }

    res.status(200).json({ success: true, message: "Webhook Received" });
  } catch (error) {
    console.log("❌ Webhook Error:", error.message);
    res.status(400).json({ success: false, message: error.message });
  }
};

export default clerkWebhooks;



















// import User from "../models/User.js";
// import { Webhook } from "svix";

// const clerkWebhooks = async (req, res) => {
//   try {
//     const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

//     const headers = {
//       "svix-id": req.headers["svix-id"],
//       "svix-signature": req.headers["svix-signature"],
//       "svix-timestamp": req.headers["svix-timestamp"],
//     };

//     const payload = req.body.toString(); // raw body
//     const evt = await whook.verify(payload, headers);

//     const { data, type } = evt;

//     switch (type) {
//       case "user.created": {
//         const userData = {
//           _id: data.id,
//           email: data.email_addresses[0].email_address,
//           username: data.first_name + " " + data.last_name,
//           image: data.image_url,
//         };
//         const newUser = await User.create(userData);
//         console.log("✅ User Created:", newUser);
//         break;
//       }

//       case "user.updated": {
//         const userData = {
//           _id: data.id,
//           email: data.email_addresses[0].email_address,
//           username: data.first_name + " " + data.last_name,
//           image: data.image_url,
//         };
//         const updatedUser = await User.findByIdAndUpdate(data.id, userData, { new: true });
//         console.log("✏️ User Updated:", updatedUser);
//         break;
//       }

//       default:
//         console.log("ℹ️ Unhandled event type:", type);
//         break;
//     }

//     res.json({ success: true, message: "Webhook Received" });
//   } catch (error) {
//     console.log("❌ Webhook Error:", error.message);
//     res.json({ success: false, message: error.message });
//   }
// };

// export default clerkWebhooks;


















// import User from "../models/User.js";
// import { Webhook } from "svix";

// const clerkWebhooks = async (req, res) => {
//   try {
//     const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

//     const headers = {
//       "svix-id": req.headers["svix-id"],
//       "svix-signature": req.headers["svix-signature"],
//       "svix-timestamp": req.headers["svix-timestamp"],
//     };
//       //verfiying Headers
//     await whook.verify(JSON.stringify(req.body), headers);
//    //Getting data from request body
//     const { data, type } = req.body;

//     const userData = {
//       _id: data.id,
//       email: data.email_addresses[0].email_address,
//       username: data.first_name + " " + data.last_name,
//       image: data.image_url,
//     };
//  //Switch case for diffrent Events
//     switch (type) {
//       case "user.created":{
//         await User.create(userData);
//         break;
//     }
//       case "user.updated":{
//         await User.findByIdAndUpdate(data.id, userData);
//         break;
//   }
  
//       default:
//         break;
//     }

//     res.json({ success: true, message: "Webhook Received" });
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// };

// export default clerkWebhooks;

