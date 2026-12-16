
import { useEffect, useRef, useState } from "react";
import {
  RiMessage3Line,
  RiCloseLine,
  RiSendPlaneFill,
  RiCustomerService2Line,
  RiRobot2Line,
  RiUser3Line,
} from "react-icons/ri";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! 👋 Welcome to ServoraCare. I'm your automated website assistant. How can I help you today?",
      time: new Date(),
    },
  ]);

  const messagesEndRef = useRef(null);
  const replyTimerRef = useRef(null);

  // Scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping, isOpen]);

  // Clear pending timer when component unmounts
  useEffect(() => {
    return () => {
      if (replyTimerRef.current) {
        clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  // Automated chatbot responses
  const getBotReply = (message) => {
    const msg = message.toLowerCase().trim();

    // Greetings
    if (/^(hello|hi|hey|hii|good morning|good evening)\b/.test(msg)) {
      return "Hello! 😊 Welcome to ServoraCare. Would you like to know about our services, booking process, pricing or customer support?";
    }

    // Available services
    if (
      msg.includes("service") ||
      msg.includes("services") ||
      msg.includes("what do you do")
    ) {
      return "ServoraCare currently offers six home services in Gwalior:\n\n⚡ Electrician\n🔧 Plumber\n📹 CCTV Installation\n❄️ AC Repair\n🎨 Painting\n🧹 Room Cleaning\n\nVisit our Services page to explore them.";
    }

    // Electrician
    if (msg.includes("electric") || msg.includes("wiring")) {
      return "Our Electrician service covers common electrical work such as switch and socket repairs, wiring, fan and light installation, and troubleshooting. Visit the Services page to request assistance.";
    }

    // Plumber
    if (msg.includes("plumb") || msg.includes("tap") || msg.includes("leak")) {
      return "Our Plumber service covers common plumbing requirements such as tap and pipe leakage, bathroom fittings, pipe installation and drainage-related work. You can submit a request through our Services page.";
    }

    // CCTV
    if (msg.includes("cctv") || msg.includes("camera")) {
      return "ServoraCare offers CCTV installation assistance, including camera installation and DVR/NVR configuration. Visit our Services page to submit your request.";
    }

    // AC Repair
    if (
      msg.includes("ac repair") ||
      msg.includes("air conditioner") ||
      msg.includes("air conditioning") ||
      msg.includes("cooling")
    ) {
      return "Our AC Repair service covers inspection, cooling-related troubleshooting, servicing and installation assistance. Submit a service request through our website.";
    }

    // Painting
    if (msg.includes("paint") || msg.includes("wall colour")) {
      return "Our Painting service includes interior painting, wall preparation, repainting and colour consultation. Visit our Services page to request this service.";
    }

    // Room Cleaning
    if (
      msg.includes("clean") ||
      msg.includes("cleaning") ||
      msg.includes("dust")
    ) {
      return "Our Room Cleaning service is intended for homes, apartments and offices. It includes general room cleaning, dusting and floor and surface cleaning.";
    }

    // Booking
    if (
      msg.includes("book") ||
      msg.includes("booking") ||
      msg.includes("request")
    ) {
      return "To request a service:\n\n1. Visit our Services page.\n2. Select the service you need.\n3. Submit your booking request.\n4. Check your booking status through your customer account.\n\nYou may need to log in or create an account. Confirmation depends on technician availability.";
    }

    // Pricing
    if (
      msg.includes("price") ||
      msg.includes("cost") ||
      msg.includes("rate") ||
      msg.includes("pricing") ||
      msg.includes("charge")
    ) {
      return "Service charges depend on the selected service and work required. Please check the booking page for the applicable amount and payment instructions before proceeding.";
    }

    // Payment
    if (
      msg.includes("payment") ||
      msg.includes("pay") ||
      msg.includes("upi") ||
      msg.includes("utr")
    ) {
      return "Please follow the payment instructions displayed for your accepted booking. If UPI payment is requested, complete the payment using the displayed details and submit the required transaction reference (UTR).";
    }

    // Technician
    if (
      msg.includes("technician") ||
      msg.includes("worker") ||
      msg.includes("professional")
    ) {
      return "ServoraCare processes booking requests based on service requirements and technician availability. You can check your booking status through your customer account.";
    }

    // Booking status
    if (
      msg.includes("status") ||
      msg.includes("track") ||
      msg.includes("my booking")
    ) {
      return "You can check your booking status by logging into your ServoraCare customer account and opening your bookings or dashboard section.";
    }

    // Cancellation
    if (
      msg.includes("cancel") ||
      msg.includes("cancellation")
    ) {
      return "For help with cancelling a booking, please contact ServoraCare through the Contact page. Include your booking ID so the support team can identify your request.";
    }

    // Refund
    if (msg.includes("refund") || msg.includes("money back")) {
      return "For payment or refund-related assistance, please contact ServoraCare through the Contact page and provide your booking ID and payment reference. Your request can then be reviewed.";
    }

    // Contact and support
    if (
      msg.includes("contact") ||
      msg.includes("support") ||
      msg.includes("help") ||
      msg.includes("customer care")
    ) {
      return "We're here to help! Please visit our Contact page on the ServoraCare website to reach the support team. Share your booking ID if your query is about an existing booking.";
    }

    // Location
    if (
      msg.includes("location") ||
      msg.includes("city") ||
      msg.includes("area") ||
      msg.includes("gwalior")
    ) {
      return "ServoraCare is an online home-services booking platform serving customers in Gwalior, Madhya Pradesh.";
    }

    // Login and account
    if (
      msg.includes("login") ||
      msg.includes("log in") ||
      msg.includes("account") ||
      msg.includes("register") ||
      msg.includes("sign up")
    ) {
      return "You can log in to your existing ServoraCare account or register for a new account using the Login and Register options on our website.";
    }

    // Thanks
    if (msg.includes("thank") || msg.includes("thanks")) {
      return "You're welcome! 😊 Thank you for choosing ServoraCare — Your Home, Our Care.";
    }

    // Goodbye
    if (
      msg.includes("bye") ||
      msg.includes("goodbye")
    ) {
      return "Thank you for visiting ServoraCare! Have a great day. 😊";
    }

    // Default response
    return "Thanks for contacting ServoraCare! I'm an automated website assistant and can help with information about our services, booking process, pricing, payments and support. Please visit our Contact page if you need further assistance.";
  };

  // Send message and generate response
  const sendMessage = (messageText = input) => {
    const cleanMessage = messageText.trim();

    if (!cleanMessage || isTyping) return;

    // Prevent overlapping timers
    if (replyTimerRef.current) {
      clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: cleanMessage,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    replyTimerRef.current = setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        sender: "bot",
        text: getBotReply(cleanMessage),
        time: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 700);
  };

  // Handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Format message time
  const formatTime = (time) => {
    return new Date(time).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const quickReplies = [
    "Our Services",
    "How to Book?",
    "Pricing",
    "Contact Support",
  ];

  return (
    <div className="fixed bottom-5 right-5 z-[9999] font-sans">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[520px] w-[calc(100vw-40px)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:w-[370px]">

          {/* Header */}
          <div className="flex items-center justify-between bg-orange-500 px-4 py-4 text-white">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20">
                <RiCustomerService2Line size={25} />
              </div>

              <div>
                <h3 className="text-base font-bold">
                  ServoraCare Support
                </h3>

                <p className="text-xs text-orange-100">
                  Automated website assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
              className="rounded-full p-2 transition hover:bg-white/20"
            >
              <RiCloseLine size={25} />
            </button>

          </div>

          {/* Messages */}
          <div
            className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4"
            aria-live="polite"
          >

            <div className="text-center">
              <span className="rounded-full bg-gray-200 px-3 py-1 text-[10px] text-gray-600">
                Welcome to ServoraCare
              </span>
            </div>

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-end gap-2 ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {message.sender === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <RiRobot2Line size={18} />
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                    message.sender === "user"
                      ? "rounded-br-sm bg-orange-500 text-white"
                      : "rounded-bl-sm border border-gray-100 bg-white text-gray-700"
                  }`}
                >

                  <p className="whitespace-pre-line break-words text-sm leading-relaxed">
                    {message.text}
                  </p>

                  <p
                    className={`mt-2 text-right text-[10px] ${
                      message.sender === "user"
                        ? "text-orange-100"
                        : "text-gray-400"
                    }`}
                  >
                    {formatTime(message.time)}
                  </p>

                </div>

                {message.sender === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                    <RiUser3Line size={18} />
                  </div>
                )}

              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <RiRobot2Line size={18} />
                </div>

                <div className="flex items-center gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* Quick Replies */}
          <div className="border-t border-gray-100 bg-white px-3 py-3">

            <p className="mb-2 text-xs font-semibold text-gray-500">
              Quick questions
            </p>

            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  disabled={isTyping}
                  onClick={() => sendMessage(reply)}
                  className="rounded-full border border-orange-200 px-3 py-1.5 text-xs font-medium text-orange-600 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {reply}
                </button>
              ))}
            </div>

          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-gray-200 bg-white p-3">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              disabled={isTyping}
              aria-label="Type your message"
              className="min-w-0 flex-1 rounded-full border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:bg-white disabled:opacity-60"
            />

            <button
              type="button"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RiSendPlaneFill size={20} />
            </button>

          </div>

          {/* Footer */}
          <div className="bg-gray-50 py-2 text-center">
            <p className="text-[10px] text-gray-400">
              ServoraCare • Automated assistance
            </p>
          </div>

        </div>
      )}

      {/* Floating Chat Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition duration-300 hover:scale-105 hover:bg-orange-600"
      >
        {isOpen ? (
          <RiCloseLine size={30} />
        ) : (
          <RiMessage3Line size={28} />
        )}
      </button>

    </div>
  );
}

export default ChatBot;
