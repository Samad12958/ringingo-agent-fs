// "use client";
// import { useEffect, useState } from "react";

// // PROJECT IMPORTS
// import { FollowUpModal } from "@/components/modals";
// import { useAuth } from "@/contexts/hooks/useAuth";
// import { isWhatsAppEnabled } from "@/components/helperFunctions";
// import { useCampaignType } from "@/redux/slice/commonSlice";
// import Image from "next/image";
// import { setActiveConversation, useActiveConversation } from "@/redux/slice/chatSlice";
// import { clearSingleChatLeadDetails } from "@/redux/slice/callCenter/callCenterPhoneSlice";
// import { useAppDispatch } from "@/redux/hooks";
// import Conversation from "@/components/call-center-components/phone/Conversation/Conversation";
// import NoteAdd from "@/components/call-center-components/phone/NoteAdd";

// /* ============================== LISTING TAB PAGE ============================== */

// const OmniConversation = ({ chatModeType }) => {
//   const [isFollowUpData, setIsFollowUpData] = useState<any>();
//   const [noteDetails, setNoteDetails] = useState<any>();
//   const [data, setData] = useState<any>([]);
//   const { user } = useAuth();
//   const dispatch = useAppDispatch();
//   const campaignType = useCampaignType();
//   const conversationData = useActiveConversation()



//   useEffect(() => {
//     const tabsData = [
//       // {
//       //   id: "1",
//       //   title: "History",
//       //   icon: "call-history2",
//       //   component: () => (
//       //     <CallHistory
//       //       setIsFollowUpData={setIsFollowUpData}
//       //       setNoteData={setNoteDetails}
//       //       activeTab={activeTab}
//       //     />
//       //   ),
//       // }
//     ];
//     if (isWhatsAppEnabled(user) && campaignType === "blended") {
//       tabsData.push({
//         id: "2",
//         title: "Conversation",
//         icon: "chat-notification",
//         component: () => <Conversation />,
//       });
//     }
//     setData([...tabsData]);
//   }, [campaignType]);

//   if (!!noteDetails)
//     return (
//       <>
//         <NoteAdd noteData={noteDetails} setNoteData={setNoteDetails} />
//       </>
//     );

//   const handleClose = () => {
//     dispatch(setActiveConversation(undefined));
//     dispatch(clearSingleChatLeadDetails());
//   }
//   const closeIcon = "/assets/icons/close.svg";


//   // for dummmy data 
//  const ActiveConversationData = [
//     {
//       "id": "m1",
//       "sender": "other",
//       "text": "Hello, I want to know more about your services.",
//       "timestamp": "10:30 AM"
//     },
//     {
//       "id": "m2",
//       "sender": "user",
//       "text": "Sure! I’ll be happy to help you ",
//       "timestamp": "10:31 AM"
//     },
//     {
//       "id": "m3",
//       "sender": "other",
//       "text": "What plans do you offer?",
//       "timestamp": "10:32 AM"
//     },
//     {
//       "id": "m4",
//       "sender": "user",
//       "text": "We have Basic, Pro and Enterprise plans.",
//       "timestamp": "10:33 AM"
//     },
//      {
//       "id": "m5",
//       "sender": "other",
//       "text": "We have great work.",
//       "timestamp": "10:36 AM"
//     },
//      {
//       "id": "m6",
//       "sender": "user",
//       "text": "okay great",
//       "timestamp": "10:38 AM"
//     },
//      {
//       "id": "m7",
//       "sender": "other",
//       "text": "nice...",
//       "timestamp": "10:40 AM"
//     }
//   ]


//   // older return 
//   // return (
//   //   <>
//   //     {isWhatsAppEnabled(user) && campaignType === "blended" && (
//   //       <div className="border-dark-800 bg-white h-[calc(100%-5.8vh)]">
//   //         <div className="bg-layout 3xl:px-6 py-2.5 px-4 flex justify-between items-center h-[5.8vh]">
//   //           <span className="3xl:text-base text-xs text-heading font-bold">
//   //             Conversation
//   //           </span>
//   //           {/* <span className="3xl:text-base text-xs text-heading font-bold"> */}
//   //           {conversationData &&
//   //             <button
//   //               onClick={handleClose}
//   //               className="text-white hover:text-green-200 transition-colors p-1 rounded-full hover:bg-white hover:bg-opacity-20"
//   //             >
//   //               <Image
//   //                 src={closeIcon}
//   //                 alt="Close"
//   //                 width={20}
//   //                 height={20}
//   //                 className="w-5 h-5"
//   //               />
//   //             </button>}
//   //           {/* </span> */}
//   //         </div>
//   //         <div className="h-[calc(100%-5.8vh)]">
//   //           <Conversation />
//   //         </div>
//   //       </div>
//   //     )}{" "}
//   //     <FollowUpModal
//   //       visible={!!isFollowUpData}
//   //       onCancleClick={() => {
//   //         setIsFollowUpData("");
//   //       }}
//   //       data={isFollowUpData}
//   //       fromCallCenter
//   //     />
//   //   </>
//   // );



//   // newer return 

//   return (<div className="bg-white border-r border-gray-200 flex flex-col h-full">
//     {/* ---------- HEADER ---------- */}
//     <div
//       className={`px-6 py-2.5 border-b flex items-center gap-3 ${chatModeType === "whatsapp"
//         ? "bg-[#E3F5EA] border-[#A8E6BF]"
//         : chatModeType === "instagram"
//           ? "bg-[#F7E6EF] border-pink-500"
//           : chatModeType === "facebook"
//             ? "bg-[#E8F0FE] border-[#2563EB]"
//             : "bg-[#e1edfa] border-[#38BDF8]"
//         }`}
//     >
//       <div className="relative">
//         <div
//           className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${chatModeType === "whatsapp"
//             ? "bg-emerald-50 text-emerald-500"
//             : chatModeType === "instagram"
//               ? "bg-[#f8f3f6] text-pink-500"
//               : chatModeType === "facebook"
//                 ? "bg-[#f8f3f6] text-[#2563EB]"
//                 : "bg-[#f7f8f9] text-[#38BDF8]"
//             }`}
//         >
//           SJ
//         </div>
//         <span
//           className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${chatModeType === "whatsapp"
//             ? "bg-emerald-500"
//             : chatModeType === "instagram"
//               ? "bg-pink-500"
//               : chatModeType === "facebook"
//                 ? "bg-[#2563EB]"
//                 : "bg-[#38BDF8]"
//             }`}
//         ></span>
//       </div>

//       <div>
//         <h3 className="text-foreground">hello</h3>
//         <p className="text-xs text-muted-foreground capitalize">
//           pending
//         </p>
//       </div>
//     </div>


//     {/* ---------- MESSAGES (SCROLLING AREA) ---------- */}
//     <div className="flex-1 overflow-y-auto px-6 py-2 space-y-4">
//       {(conversationData?.messages?.length
//         ? conversationData.messages
//         : ActiveConversationData
//       ).map((message) => (
//         <div
//           key={message.id}
//           className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
//             } animate-in slide-in-from-bottom-2 duration-300`}
//         >
//           <div className="flex items-end gap-2 max-w-[70%]">
//             {message.sender === "other" && (
//               <div
//                 className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${chatModeType === "whatsapp"
//                   ? "bg-emerald-50 text-emerald-500"
//                   : chatModeType === "instagram"
//                     ? "bg-[#f8f3f6] text-pink-500"
//                     : chatModeType === "facebook"
//                       ? "bg-[#f8f3f6] text-[#2563EB]"
//                       : "bg-[#f7f8f9] text-[#38BDF8]"
//                   }`}
//               >
//                 SJ
//               </div>
//             )}

//             <div
//               className={`rounded-2xl px-4 py-2 ${message.sender === "other"
//                 ? chatModeType === "whatsapp"
//                   ? "bg-emerald-50"
//                   : chatModeType === "instagram"
//                     ? "bg-[#F7E6EF]"
//                     : chatModeType === "facebook"
//                       ? "bg-[#E8F0FE]"
//                       : "bg-[#E1EDFA]"
//                 : "bg-[#F5F5F5]"
//                 }`}
//             >
//               <p className="text-sm leading-relaxed">{message.text}</p>
//               <span className="text-xs opacity-60 block mt-1">
//                 {message.timestamp}
//               </span>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>


//     {/* ---------- STICKY FOOTER ---------- */}
//     <div
//       className={`sticky bottom-0 border-t-[3px] ${chatModeType === "whatsapp"
//         ? "bg-emerald-50 border-emerald-500"
//         : chatModeType === "instagram"
//           ? "bg-[#F7E6EF] border-pink-500"
//           : chatModeType === "facebook"
//             ? "bg-[#E8F0FE] border-[#2563EB]"
//             : "bg-[#E1EDFA] border-[#38BDF8]"
//         }  p-4 z-10`}
//     >
//       <div className="flex items-center gap-4 max-w-3xl mx-auto">
//         <button className="text-gray-700 hover:text-gray-900">
//           📎
//         </button>
//         <button className="text-gray-700 hover:text-gray-900">
//           😊
//         </button>

//         <input
//           type="text"
//           placeholder="Type a message..."
//           className="flex-1 bg-white px-4 py-2 rounded-xl shadow-sm outline-none text-gray-700"
//         />

//         <button
//           className={`${chatModeType === "whatsapp"
//             ? "bg-emerald-500"
//             : chatModeType === "instagram"
//               ? "bg-pink-500"
//               : chatModeType === "facebook"
//                 ? "bg-[#2563EB]"
//                 : "bg-[#38BDF8]"
//             }  text-white p-3 rounded-xl shadow-sm`}
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth="2"
//             stroke="currentColor"
//             className="w-5 h-5"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M6 12L3 4l18 8L3 20l3-8zm0 0h7"
//             />
//           </svg>
//         </button>
//       </div>
//     </div>

//   </div>);



// };

// export default OmniConversation











"use client";
import { useEffect, useState } from "react";
import { format } from "date-fns";

// PROJECT IMPORTS
import { FollowUpModal } from "@/components/modals";
import { useAuth } from "@/contexts/hooks/useAuth";
import { isWhatsAppEnabled } from "@/components/helperFunctions";
import { useCampaignType, useSelectedCampaign } from "@/redux/slice/commonSlice";
import Image from "next/image";
import { setActiveConversation, useActiveConversation } from "@/redux/slice/chatSlice";
import { clearSingleChatLeadDetails } from "@/redux/slice/callCenter/callCenterPhoneSlice";
import { useAppDispatch } from "@/redux/hooks";
import {
  getWhatsAppMessagesList,
  senMessage,
  senInstaMessage,
  setActiveConversation as setActiveConvAction,
  useNewConversation,
} from "@/redux/slice/chatSlice";
import { getMessageFromNumber } from "@/components/helperFunctions";
import { onShowLeadInfo } from "@/redux/slice/commonSlice";
import { getSingleChatLead } from "@/redux/slice/callCenter/callCenterPhoneSlice";
import { io } from "socket.io-client";
import NoteAdd from "@/components/call-center-components/phone/NoteAdd";



const OmniConversation = ({ chatModeType }) => {
  const { user } = useAuth();
  const dispatch = useAppDispatch();
  const campaignType = useCampaignType();
  const selectedCampaign = useSelectedCampaign();
  const activeConversation = useActiveConversation();
  const newConversation = useNewConversation();
  const [isLoading, setIsLoading] = useState(false);
  const [conversationData, setConversationData] = useState<any>();
  const [previewImages, setPreviewImages] = useState<any[]>([]);
  const [previewFiles, setPreviewFiles] = useState<any[]>([]);
  const [replyMessageId, setReplyMessageId] = useState(-1);
  const [editMessageId, setEditMessageId] = useState(-1);
  const [extensionList, setExtensionList] = useState<any[]>([]);



  /* ---------- dummy data when no messages ---------- */
  const ActiveConversationData = [
    { id: "m1", sender: "other", message_type: "1", text: "Hello, I want to know more about your services.", timestamp: "10:30 AM" },
    { id: "m2", sender: "user", message_type: "0", text: "Sure! I’ll be happy to help you.", timestamp: "10:31 AM" },
    { id: "m3", sender: "other", message_type: "1", text: "What plans do you offer?", timestamp: "10:32 AM" },
    { id: "m4", sender: "user", message_type: "0", text: "We have Basic, Pro and Enterprise plans.", timestamp: "10:33 AM" },
    { id: "m5", sender: "other", message_type: "1", text: "Can you explain the differences?", timestamp: "10:34 AM" },
    { id: "m6", sender: "user", message_type: "0", text: "Basic is free, Pro adds analytics, Enterprise has SLA.", timestamp: "10:35 AM" },
  ];




  const closeIcon = "/assets/icons/close.svg";



  /* ---------- socket ---------- */
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  const socket = io(baseUrl, {
    query: {
      token: user?.access_token,
      agent_uuid: user?.agent_detail?.uuid,
      browserToken: user?.agent_detail?.browserToken,
      user_uuid: user?.agent_detail?.uuid,
      agent_id: user?.agent_detail?.id,
    },
    auth: {
      token: user?.access_token,
      browserToken: user?.agent_detail?.browserToken,
    },
    transports: ["websocket", "polling"],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    timeout: 20000,
  });


  useEffect(() => {
    socket.on("whatsapp_message_live", (data) => {
      if (!conversationData) return;
      const current = conversationData[getMessageFromNumber(conversationData)];
      const incoming = data[getMessageFromNumber(data)];
      if (current !== incoming) return;

      const newMsg = {
        message_id: data.messageId,
        text_content: data.messageBody,
        timestamp: data.timestamp,
        message_type: "1",
        from_number: data.from_number,
        phone_number_id: data.phone_number_id,
        unread: "0",
        image_url: data.image_url || [],
        document_url: data.document_url || [],
      };
      const updated = [...(conversationData.messages || []), newMsg];
      setConversationData({ ...conversationData, messages: updated });
      dispatch(setActiveConvAction({ ...conversationData, messages: updated }));
      scrollToEnd();
    });
    return () => socket.off("whatsapp_message_live");
  }, [conversationData, socket, dispatch]);



  /* ---------- fetch messages ---------- */
  const getAllMessages = async (payload?: any) => {
    const active = payload || activeConversation;
    if (!active) return;
    setIsLoading(true);
    const res = await dispatch(
      getWhatsAppMessagesList({
        phone_number_id: active.phone_number_id,
        instagram_business_account_id: active.channel_identifiers?.instagram_business_account_id,
        from_number: active[getMessageFromNumber(active)],
        channel_type: active.channel_type,
      })
    ).unwrap();
    const merged = { ...active, messages: res?.data ?? [] };
    setConversationData(merged);
    dispatch(setActiveConvAction(merged));
    setIsLoading(false);
    scrollToEnd();
  };


  useEffect(() => {
    if (activeConversation?.user_uuid) getAllMessages();
  }, [activeConversation]);



  /* ---------- send message ---------- */
  const sendTextMessage = (text: string) => {
    if (!text.trim() || !conversationData) return;
    const payload = {
      to: conversationData.from_number,
      phone_number_id: conversationData.phone_number_id,
      text_content: text.trim(),
      text_type: "text",
      channelType: conversationData.channel_type || "WhatsApp",
    };
    const formData = new FormData();
    formData.append("to", payload.to);
    formData.append("text_content", payload.text_content);
    formData.append("text_type", payload.text_type);
    formData.append("phone_number_id", payload.phone_number_id);

    const action = payload.channelType === "Instagram" ? senInstaMessage : senMessage;
    dispatch(action(formData)).then(() => getAllMessages());
  };



  /* ---------- file preview ---------- */
  const closePreview = () => {
    setPreviewImages([]);
    setPreviewFiles([]);
  };


  /* ---------- scroll ---------- */
  const scrollToEnd = () =>
    setTimeout(() => {
      const box = document.getElementById("messageBody");
      if (box) box.scrollTop = box.scrollHeight;
    }, 300);



  /* ---------- lead info ---------- */
  const onGetSingleChatLeadInfo = async (lead_uuid: string) => {
    try {
      await dispatch(getSingleChatLead(lead_uuid)).unwrap();
      dispatch(onShowLeadInfo(true));
    } catch (error: any) {
      console.log("Get lead Info Err--->", error?.message);
    }
  };


  /* ---------- modal helpers ---------- */
  const [isFollowUpData, setIsFollowUpData] = useState<any>();
  const [noteDetails, setNoteDetails] = useState<any>();


  if (!!noteDetails)
    return <NoteAdd noteData={noteDetails} setNoteData={setNoteDetails} />;

  const handleClose = () => {
    dispatch(setActiveConversation(undefined));
    dispatch(clearSingleChatLeadDetails());
  };
  

  return (
    <>
      {isWhatsAppEnabled(user) && campaignType === "blended" && (
        <div className="bg-white border-r border-gray-200 flex flex-col h-full">
          {/* ---------- HEADER ---------- */}
          <div
            className={`px-6 py-2.5 border-b flex items-center gap-3 ${chatModeType === "whatsapp"
                ? "bg-[#E3F5EA] border-[#A8E6BF]"
                : chatModeType === "instagram"
                  ? "bg-[#F7E6EF] border-pink-500"
                  : chatModeType === "facebook"
                    ? "bg-[#E8F0FE] border-[#2563EB]"
                    : "bg-[#e1edfa] border-[#38BDF8]"
              }`}
          >
            {conversationData && (
              <button
                onClick={handleClose}
                className="ml-auto text-gray-500 hover:text-gray-800 transition-colors"
              >
                <Image src="/assets/icons/close.svg" alt="Close" width={20} height={20} className="w-5 h-5" />
              </button>
            )}

            <div className="relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${chatModeType === "whatsapp"
                    ? "bg-emerald-50 text-emerald-500"
                    : chatModeType === "instagram"
                      ? "bg-[#f8f3f6] text-pink-500"
                      : chatModeType === "facebook"
                        ? "bg-[#f8f3f6] text-[#2563EB]"
                        : "bg-[#f7f8f9] text-[#38BDF8]"
                  }`}
              >
                {(conversationData?.name ||
                  `${conversationData?.first_name || ""} ${conversationData?.last_name || ""}`.trim() ||
                  "U"
                ).charAt(0)}
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${chatModeType === "whatsapp"
                    ? "bg-emerald-500"
                    : chatModeType === "instagram"
                      ? "bg-pink-500"
                      : chatModeType === "facebook"
                        ? "bg-[#2563EB]"
                        : "bg-[#38BDF8]"
                  }`}
              />
            </div>

            <div>
              <h3 className="text-foreground">
                {conversationData?.name ||
                  `${conversationData?.first_name || ""} ${conversationData?.last_name || ""}`.trim() ||
                  "Unknown"}
              </h3>
              <p className="text-xs text-muted-foreground capitalize">
                {conversationData?.status || "pending"}
              </p>
            </div>
          </div>

          {/* file preview bar */}
          {(previewImages.length > 0 || previewFiles.length > 0) && (
            <div className="px-4 py-2 border-b bg-gray-50 flex items-center gap-2 text-sm">
              <span className="text-gray-600">Attached:</span>
              {previewImages.map((f, i) => (
                <span key={i} className="bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {f.name}
                </span>
              ))}
              {previewFiles.map((f, i) => (
                <span key={i} className="bg-green-100 text-green-700 px-2 py-1 rounded">
                  {f.name}
                </span>
              ))}
              <button onClick={closePreview} className="ml-auto text-red-500">✕</button>
            </div>
          )}

          {/* ---------- MESSAGES  ---------- */}
          <div id="messageBody" className="flex-1 overflow-y-auto px-6 py-2 space-y-4">
            {isLoading && <div className="h-full grid place-items-center"><span className="text-gray-400">Loading…</span></div>}
            {!isLoading &&
              (conversationData?.messages?.length
                ? conversationData.messages
                : ActiveConversationData
              ).map((msg: any) => {
                const side =
                  msg.message_type === "0" ||
                    msg.from_number === user?.phone_number ||
                    msg.sender === "user"
                    ? "user"
                    : "other";
                return (
                  <div
                    key={msg.id || msg.message_id}
                    className={`flex ${side === "user" ? "justify-end" : "justify-start"} animate-in slide-in-from-bottom-2 duration-300`}
                  >
                    <div className="flex items-end gap-2 max-w-[70%]">
                      {side === "other" && (
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${chatModeType === "whatsapp"
                              ? "bg-emerald-50 text-emerald-500"
                              : chatModeType === "instagram"
                                ? "bg-[#f8f3f6] text-pink-500"
                                : chatModeType === "facebook"
                                  ? "bg-[#f8f3f6] text-[#2563EB]"
                                  : "bg-[#f7f8f9] text-[#38BDF8]"
                            }`}
                        >
                          {(conversationData?.name || conversationData?.first_name || "U").charAt(0)}
                        </div>
                      )}
                      <div
                        className={`rounded-2xl px-4 py-2 ${side === "other"
                            ? chatModeType === "whatsapp"
                              ? "bg-emerald-50"
                              : chatModeType === "instagram"
                                ? "bg-[#F7E6EF]"
                                : chatModeType === "facebook"
                                  ? "bg-[#E8F0FE]"
                                  : "bg-[#E1EDFA]"
                            : "bg-[#F5F5F5]"
                          }`}
                      >
                        <p className="text-sm leading-relaxed">{msg.text_content || msg.text || "Media message"}</p>
                        <span className="text-xs opacity-60 block mt-1">{msg.timestamp || format(new Date(), "hh:mm a")}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* ---------- FOOTER  ---------- */}
          <div
            className={`sticky bottom-0 border-t-[3px] ${chatModeType === "whatsapp"
                ? "bg-emerald-50 border-emerald-500"
                : chatModeType === "instagram"
                  ? "bg-[#F7E6EF] border-pink-500"
                  : chatModeType === "facebook"
                    ? "bg-[#E8F0FE] border-[#2563EB]"
                    : "bg-[#E1EDFA] border-[#38BDF8]"
              }  p-4 z-10`}
          >
            <div className="flex items-center gap-4 max-w-3xl mx-auto">
              {/* file pickers */}
              <label className="cursor-pointer text-gray-700 hover:text-gray-900">
                📎
                <input
                  type="file"
                  multiple
                  hidden
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    const images = files.filter((f) => f.type.startsWith("image/"));
                    const docs = files.filter((f) => !f.type.startsWith("image/"));
                    if (images.length) setPreviewImages(images);
                    if (docs.length) setPreviewFiles(docs);
                  }}
                />
              </label>
              <button className="text-gray-700 hover:text-gray-900">😊</button>

              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-white px-4 py-2 rounded-xl shadow-sm outline-none text-gray-700"
                onKeyDown={(e) => {
                  if (e.key !== "Enter") return;
                  const text = e.currentTarget.value.trim();
                  if (!text) return;
                  sendTextMessage(text);
                  e.currentTarget.value = "";
                }}
              />

              <button
                onClick={() => {
                  const input = document.querySelector<HTMLInputElement>('input[placeholder="Type a message..."]');
                  if (!input) return;
                  const text = input.value.trim();
                  if (!text) return;
                  sendTextMessage(text);
                  input.value = "";
                }}
                className={`${chatModeType === "whatsapp"
                    ? "bg-emerald-500"
                    : chatModeType === "instagram"
                      ? "bg-pink-500"
                      : chatModeType === "facebook"
                        ? "bg-[#2563EB]"
                        : "bg-[#38BDF8]"
                  }  text-white p-3 rounded-xl shadow-sm`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3 4l18 8L3 20l3-8zm0 0h7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <FollowUpModal
        visible={!!isFollowUpData}
        onCancleClick={() => setIsFollowUpData("")}
        data={isFollowUpData}
        fromCallCenter
      />
    </>
  );
};

export default OmniConversation;