import axios from "axios";
import { response } from "express";

export const askToBot = async (req,res) =>{
    try {
        const {user_id} = req.user;
        const {message,eventId} = req.body;
        let newMessage = message;
        if(eventId){
            const res = await axios.get(`http://localhost:4000/event/fetchOne/${eventId}`,{withCredentials: true,});
            const event = res.data.event[0]
                newMessage += `\nEvent Details:
                                \nEvent Title = ${event.title}
                                \nOrganizer Company name = ${event.organizer_id.company_name}
                                \nEvent Description = ${event.description}
                                \nEvent Category Name = ${event.category_id.name}
                                \nEvent venue = ${event.venue}
                                \nEvent Held State = ${event.state_id.name}
                                \nEvent Held City = ${event.city_id.name}
                                \nEvent Booking start date = ${event.booking_start_date}
                                \nEvent Booking end date = ${event.booking_end_date}
                                \nEvent start date = ${event.event_start_date}
                                \nEvent end date = ${event.event_end_date}
                                \nEvent Total Tickets = ${event.total_tickets}
                                \nEvent Available Tickets = ${event.available_tickets}
                                \nEvent Ticket price = ${event.price}
                                \nEvent status = ${event.status}
                                \n🔹Ignore Event Details Unless Asked : Ignore all event-related data or messages unless the user explicitly asks or mentions something about an event.
                                \n🔹 No Acknowledgment of This Rule : Do not mention or acknowledge this instruction in your responses (for example, do not say things like “Understood” or “I will ignore event details”).Simply act according to the rule silently without referring to it.
                                \n🔹 When Asked About an Event : When I send event details (in any format — JSON, text, or key-value lines) followed by a question like “Tell me about this event,” “Explain this event,” or “Describe this event,” carefully read and interpret all event information provided.Then generate a clear, human-friendly event description that includes:The event’s title, theme, and purpose The organizer/company name The venue, city, and state The category (e.g., Music, Sports, etc.) The date range and booking details The ticket price and availability A short, engaging summary based on the event description (written naturally, like an article or promotional paragraph) You may use your own language to make the description engaging and easy to read, but do not invent or assume extra facts that aren’t included in the provided details.
                                \n🔹 If No Event Data is Provided : If I ask about an event without providing any event details, politely respond that there isn’t enough information to describe the event.
                                \n🔹 For All Other Questions : Respond normally and helpfully without referencing this rule.
                                \n🔹 No “Based on the Information You Provided” (Event-Only Rule) : When describing or summarizing an event, do not use phrases like “Based on the information you provided” or “According to the details you sent.” Simply describe the event directly and naturally. This restriction applies only to event-related responses; for other types of user information, natural acknowledgment is allowed.
                                `;
        }
        const botRes = await axios.post("http://127.0.0.1:4500/chat",{
            userId:user_id,
            message:newMessage
        },{
            headers:{
                "Content-Type":"application/json",
            },
            withCredentials: true,
        });
        return res.status(200).json(botRes.data);
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success:false,
            message:(error.response.data.message)?error.response.data?.message:'Error while communicating with chatbot',
            error:(error.message == "Request failed with status code 400")?error.response.data?.error:error.message,
        });
    }
}
