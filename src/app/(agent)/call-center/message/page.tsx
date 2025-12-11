// "use client";
// import { useEffect, useRef, useState } from "react";
// import LeadInformationTab from "@/components/call-center-components/phone/LeadInformationTab";
// import { useAppDispatch } from "@/redux/hooks";
// import {
//   getActiveUnreadChat,
//   onUnSelectCampaign,
// } from "@/redux/slice/chatSlice";
// import {
//   onSelectCampaign,
//   onSelectCampaignMode,
//   onSetCampaignType,
//   setCampaignFetched,
//   setCampaignUpdated,
//   useCampaignFetched,
//   useCampaignUpdated,
//   useSelectedCampaign,
//   useUserEntry,
// } from "@/redux/slice/commonSlice";
// import { SocketProvider } from "@/contexts/chatSocket/SocketProvider";
// import { useAuth } from "@/contexts/hooks/useAuth";
// import { isWhatsAppEnabled } from "@/components/helperFunctions";
// import {
//   getCampaign,
//   getCampaignList,
//   getCampaignOption,
//   updateAgentCampaign,
// } from "@/redux/slice/campaignSlice";
// import ActiveList from "@/components/call-center-components/phone/ActiveList";
// import ListingTabWhatsapps from "@/components/call-center-components/phone/ListingTabWhatsapps";
// /* ============================== Omni PAGE ============================== */



// // const platformData = {
// //   whatsapp: {
// //     conversations: [
// //   {
// //     id: 1,
// //     initials: "SJ",
// //     name: "Sarah Johnson",
// //     message: "Hey! How are you doing?",
// //     time: "2m ago",
// //     unread: 2,
// //     status: "online",
// //   },
// //   {
// //     id: 2,
// //     initials: "MC",
// //     name: "Mike Chen",
// //     message: "Thanks for the update!",
// //     time: "15m ago",
// //     unread: 0,
// //     status: "online",
// //   },
// //   {
// //     id: 3,
// //     initials: "EW",
// //     name: "Emma Wilson",
// //     message: "Can we schedule a call?",
// //     time: "1h ago",
// //     unread: 1,
// //     status: "offline",
// //   },
// // ], // your existing list
// //     messages: [
// //   {
// //     id: "1",
// //     text: "Hey! How are you doing?",
// //     sender: "other",
// //     timestamp: "10:30 AM",
// //   },
// //   {
// //     id: "2",
// //     text: "I'm doing great! Thanks for asking. How about you?",
// //     sender: "user",
// //     timestamp: "10:32 AM",
// //   },
// //   {
// //     id: "3",
// //     text: "Pretty good! Just wanted to check in about the project.",
// //     sender: "other",
// //     timestamp: "10:33 AM",
// //   },
// //   {
// //     id: "4",
// //     text: "Sure! Everything is going according to plan. We should be ready by next week.",
// //     sender: "user",
// //     timestamp: "10:35 AM",
// //   },
// // ], // your existing messages
// //     lead: {
// //   initials: "AR",
// //   name: "Alex Rivera",
// //   email: "sarah.j@example.com",
// //   phone: "+1 (555) 123-4567",
// //   location: "San Francisco, CA",
// //   joined: "Joined Dec 2024",
// //   platform: "instagram",
// //   platformIcon: "📷",
// //   history: [{ title: "Project Discussion", date: "Today", time: "10:30 AM" }],
// // }, 
// //   },

// //   instagram: {
// //     conversations: [
// //       {
// //         id: 1,
// //         initials: "AR",
// //         name: "Anna Roberts",
// //         message: "Did you get my DM?",
// //         time: "5m ago",
// //         unread: 1,
// //         status: "online",
// //       },
// //       {
// //         id: 2,
// //         initials: "TH",
// //         name: "Tom Harris",
// //         message: "Thanks!",
// //         time: "20m ago",
// //         unread: 0,
// //         status: "offline",
// //       },
// //     ],
// //     messages: [
// //       {
// //         id: "1",
// //         text: "Hey, did you see my new post?",
// //         sender: "other",
// //         timestamp: "9:10 AM",
// //       },
// //       {
// //         id: "2",
// //         text: "Yes! It looks great 🔥",
// //         sender: "user",
// //         timestamp: "9:12 AM",
// //       },
// //     ],
// //     lead: {
// //   initials: "AR",
// //   name: "Alex Rivera",
// //   email: "sarah.j@example.com",
// //   phone: "+1 (555) 123-4567",
// //   location: "San Francisco, CA",
// //   joined: "Joined Dec 2024",
// //   platform: "instagram",
// //   platformIcon: "📷",
// //   history: [{ title: "Project Discussion", date: "Today", time: "10:30 AM" }],
// // },
// //   },

// //   facebook: {
// //     conversations: [
// //       {
// //         id: 1,
// //         initials: "JW",
// //         name: "John Walker",
// //         message: "Check messenger!",
// //         time: "1h ago",
// //         unread: 0,
// //         status: "online",
// //       },
// //     ],
// //     messages: [
// //       {
// //         id: "1",
// //         text: "Hello from Facebook!",
// //         sender: "other",
// //         timestamp: "8:30 AM",
// //       },
// //     ],
// //     lead: {
// //       initials: "JW",
// //       name: "John Walker",
// //       email: "john.w@example.com",
// //       phone: "+1 (888) 123-5555",
// //       location: "Austin, Texas",
// //       joined: "Joined Sep 2023",
// //       platform: "facebook",
// //       platformIcon: "📘",
// //       history: [{ title: "Messenger Chat", date: "Today", time: "8:30 AM" }],
// //     },
// //   },
// // };
// // type Platform = 'whatsapp' | 'instagram' | 'facebook';

// export default function Phone() {
//   const [activeId, setActiveId] = useState<string>("2");
//   const selectedCampaign = useSelectedCampaign();
//   const campaignFetched = useCampaignFetched();
//   const campaignUpdated = useCampaignUpdated();
//   const userEntry = useUserEntry();
//   const [active, setActive] = useState("whatsapp");
//   const { user } = useAuth();

//   const dispatch = useAppDispatch();

//   const [initialValues, setInitialValues] = useState<any>({});
//   // // RADIO OPTIONS
//   const options = [
//     { label: "Log In", value: "0", isDisabled: false },
//     //{ label: "Break", value: "1", isDisabled: false },
//     { label: "Log Out", value: "2", isDisabled: false },
//   ];
//   const getOptions = (status: string) => {
//     if (status === "0") {
//       return options;
//     } else if (status === "1") {
//       let newOption = options.map((x) => {
//         return {
//           ...x,
//           isDisabled: x.value === "2" ? true : false,
//         };
//       });
//       return newOption;
//     } else if (status === "2") {
//       let newOption = options.map((x) => {
//         return {
//           ...x,
//           isDisabled: x.value === "1" ? true : false,
//         };
//       });
//       return newOption;
//     } else {
//       return options;
//     }
//   };

//   const onGetCampaign = async () => {
//     try {
//       const response: any = await dispatch(getCampaignList()).unwrap();
//       const res: any = await dispatch(getCampaign({ list: "all" })).unwrap();
//       console.log("selectedCampaignselectedCampaign response ", response);
//       console.log("selectedCampaignselectedCampaign resss", res);
//       if (res && res?.statusCode === 200) {
//         let newObj = {};
//         let newData: any = [];
//         let inboundData =
//           res?.data?.inbound_campaign && res?.data?.inbound_campaign.length
//             ? res?.data?.inbound_campaign.map((x: any) => {
//                 return {
//                   ...x,
//                   dataType: "inbound",
//                 };
//               })
//             : [];
//         let outboundData =
//           res?.data?.outbound_campaign && res?.data?.outbound_campaign.length
//             ? res?.data?.outbound_campaign.map((x: any) => {
//                 return {
//                   ...x,
//                   dataType: "outbound",
//                 };
//               })
//             : [];
//         let blendedData =
//           res?.data?.blended_campaign && res?.data?.blended_campaign.length
//             ? res?.data?.blended_campaign.map((x: any) => {
//                 return {
//                   ...x,
//                   dataType: "blended",
//                 };
//               })
//             : [];
//         let prepareData = [...inboundData, ...outboundData, ...blendedData];

//         prepareData.forEach((val: any) => {
//           console.log(
//             "selectedCampaignselectedCampaign preparedataaaa",
//             prepareData
//           );
//           if (response?.data?.length) {
//             response.data?.forEach((value: any) => {
//               console.log("selectedCampaignselectedCampaign valuessss", value);
//               if (value._id.campaign_uuid === val.uuid) {
//                 newObj = {
//                   ...newObj,
//                   [val.uuid]: value?.login_status,
//                 };
//                 newData.push({
//                   ...val,
//                   options: getOptions(value?.login_status) || [],
//                 });
//               }
//             });
//           } else {
//             newObj = { ...newObj, [val.uuid]: "2" };
//             newData.push({
//               ...val,
//               options: getOptions("2") || [],
//             });
//           }
//         });
//         console.log("selectedCampaignselectedCampaign newobjj", newObj);
//         let Ids: any = [];
//         newData?.map((x: any) => {
//           Ids.push(x.uuid);
//         });
//         prepareData.map((val: any) => {
//           if (!Ids.includes(val.uuid)) {
//             newObj = { ...newObj, [val.uuid]: "2" };
//             newData.push({
//               ...val,
//               options: getOptions("2") || [],
//             });
//           }
//         });
//         setInitialValues(newObj);
//       }
//     } catch (error: any) {
//       console.log("Get campaign list Err ---->", error?.message);
//     }
//   };

//   const onGetCampaignOption = async () => {
//     try {
//       console.log("selectedCampaignselectedCampaign before ");
//       const result = await dispatch(
//         getCampaignOption({ list: "all" })
//       ).unwrap();
//       console.log("selectedCampaignselectedCampaign after ", result);

//       if (result?.data?.length > 0) {
//         dispatch(onSelectCampaignMode(result?.data[0]?.dial_method));
//         dispatch(
//           onSetCampaignType(
//             result?.data[0]?.campaign_type === "0"
//               ? "outbound"
//               : result.data[0]?.campaign_type === "2"
//               ? "blended"
//               : "inbound"
//           )
//         );
//         dispatch(onSelectCampaign(result.data[0].uuid));
//       }
//     } catch (error: any) {
//       console.log("Get campaign list Err ---->", error?.message);
//     }
//   };

//   const campaignUpdate = async () => {
//     try {
//       let payload: any = {
//         campaigns_details: [],
//         feature: userEntry ? userEntry : "login-entry",
//       };
//       console.log("initialValues", initialValues);
//       Object.entries(initialValues)?.map(([key, val]: any) => {
//         let obj: any = {
//           campaign_uuid: key,
//           login_status: val,
//         };
//         payload["campaigns_details"].push(obj);
//       });
//       console.log("selectedCampaignselectedCampaign  payload", payload);
//       let res: any = await dispatch(updateAgentCampaign(payload)).unwrap();
//       if (res && res.statusCode === 200) {
//         // Success(res.data);
//         onGetCampaignOption();
//         // dispatch(onSelectCampaign("44fafdc6-5a87-47f3-8498-5656953cae6e"))
//         // Cookies.set("campaign_modal", "1", { expires: 1 });
//         // setIsUpdateLoading(false);
//         // liveChatOption(1);
//       }
//     } catch (error: any) {
//       console.log("error while updating campaign", error.message);
//     }
//   };

//   useEffect(() => {
//     if (userEntry === "login-entry" && !campaignFetched) {
//       dispatch(setCampaignFetched(true));
//       onGetCampaign();
//     }
//   }, [userEntry, campaignFetched]);

//   useEffect(() => {
//     if (Object.keys(initialValues).length && !campaignUpdated) {
//       dispatch(setCampaignUpdated(true));
//       campaignUpdate();
//     }
//   }, [initialValues, campaignUpdated]);

//   console.log("selectedCampaignselectedCampaign", selectedCampaign);
//   // dispatch(onSelectCampaignMode("2"));
//   // dispatch(onSetCampaignType("outbound"));
//   // dispatch(onSelectCampaign("44fafdc6-5a87-47f3-8498-5656953cae6e"));
//   // const { user } = useAuth();

//   useEffect(() => {
//     if (selectedCampaign) {
//       dispatch(
//         getActiveUnreadChat({ campaign_uuid: selectedCampaign })
//       ).unwrap();
//     } else {
//       dispatch(onUnSelectCampaign());
//     }
//   }, [selectedCampaign]);

//   const tabs = [
//     { id: "whatsapp", label: "WhatsApp", subtitle: "Chats", badge: 3 },
//     { id: "instagram", label: "Instagram", subtitle: "Messages", badge: 1 },
//     { id: "facebook", label: "Facebook", subtitle: "Inbox", badge: 0 },
//   ];
// // const current = platformData[active as Platform] || {};

// //   const platformConversations = current.conversations || [];
// //   const platformMessages = current.messages || [];
// //   const platformLead = current.lead || null;

//   return (
//     // chat socket ::yaksh::
//     <SocketProvider>
//       <div className="bg-white rounded-[10px]">
//         {/* Tabs header */}
//         <div className="flex gap-4 items-center border-b-2 border-grey-500 p-2">
//           {tabs?.map((t) => (
//             <button
//               key={t.id}
//               onClick={() => setActive(t.id)}
//               className={`
//         flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md 
//         transition-all  
//         ${
//           active === t.id
//             ? "font-bold text-gray-900"
//             : "text-gray-700 hover:bg-gray-100"
//         }
//       `}
//             >
//               {/* colored dot */}
//               <span
//                 className={`w-3 h-3 rounded-full 
//           ${
//             t.id === "whatsapp"
//               ? "bg-green-500"
//               : t.id === "instagram"
//               ? "bg-pink-400"
//               : t.id === "facebook"
//               ? "bg-blue-600"
//               : "bg-sky-400"
//           }`}
//               ></span>

//               {/* Label */}
//               <span className="text-sm">{t.label}</span>

//               {/* Count badge */}
//               <span
//                 className={`
//           text-xs px-2 py-0.5 rounded-full font-medium 
//           ${
//             t.badge > 0
//               ? `${
//                   t.id === "whatsapp"
//                     ? "bg-green-500"
//                     : t.id === "instagram"
//                     ? "bg-pink-400"
//                     : t.id === "facebook"
//                     ? "bg-blue-600"
//                     : "bg-sky-400"
//                 } text-white`
//               : "bg-gray-200 text-gray-600"
//           }
//         `}
//               >
//                 {t.badge}
//               </span>
//             </button>
//           ))}
//         </div>
//         {/* dd */}
//         <div
//         className="grid gap-4 min-h-[calc(100vh-120px)] bg-[#f8f9fc] pt-4"
//         style={{ gridTemplateColumns: "25% 75%" }}
//         >
//         {/* LEFT PANEL (Now has history instead of ActiveList) */}
//         <div className="flex flex-col gap-4 overflow-y-auto ">
//           {/* <div className="bg-white rounded-2xl shadow-md p-4">
//             <WaitingCalls />
//           </div> */}

//           {/* <div className="bg-white rounded-2xl shadow-md p-5 flex-1 min-h-[360px]">
//             <ListingTab activeId={activeId} setActiveId={setActiveId} activeTab="" />
//           </div> */}
//           <div className="bg-white rounded-2xl shadow-md p-4 min-h-[400px]">
//             <ActiveList
//               setActiveId={setActiveId}
//               sectionClass="h-full"
//               sectionBodyClass="h-[calc(100%-2rem)]"
//             />
//           </div>

//           {/* {isWhatsAppEnabled(user) && (
//             <div className="bg-white rounded-2xl shadow-md p-4 min-h-[200px]">
//               <UnreadList sectionClass="h-full" sectionBodyClass="h-[calc(100%-1.5rem)]" />
//             </div>
//           )} */}
//           </div>

//           {/* RIGHT PANEL */}
//         <div className="flex flex-col gap-4 overflow-y-auto ">
//           {/* Top Row: ActiveList + LeadInformationTab */}
//           <div
//             className="grid gap-4"
//             style={{ gridTemplateColumns: "68% 30%" }}
//           >
//             <div className="bg-white rounded-2xl shadow-md p-5 flex-1 min-h-[360px]">
//               <ListingTabWhatsapps />
//             </div>
//             {/* <div className="bg-white rounded-2xl shadow-md p-4 min-h-[400px]">
//               <ActiveList
//                 setActiveId={setActiveId}
//                 sectionClass="h-full"
//                 sectionBodyClass="h-[calc(100%-2rem)]"
//               />
//             </div> */}
//             <div className="bg-white rounded-2xl shadow-md p-4 max-h-[400px]">
//             <LeadInformationTab />
//           </div>
//           </div>

//           {/* Full-width CrmInformation */}
//           {/* <div className="bg-white rounded-2xl shadow-md p-4 min-h-[220px]">
//             <CrmInformation />
//           </div> */}
//         </div>
//       </div>
//       </div>
//     </SocketProvider>
//   );
// }










//samad's code




"use client";
import { useEffect, useRef, useState } from "react";
import CrmInformation from "@/components/call-center-components/phone/CrmInformation";
import LeadInformationTab from "@/components/call-center-components/phone/LeadInformationTab";
import ListingTab from "@/components/call-center-components/phone/ListingTab";
import UnreadList from "@/components/call-center-components/phone/UnreadList";
import WaitingCalls from "@/components/call-center-components/phone/WaitingCalls";
import { useAppDispatch } from "@/redux/hooks";
import {
  getActiveUnreadChat,
  onUnSelectCampaign,
} from "@/redux/slice/chatSlice";
import {
  onSelectCampaign,
  onSelectCampaignMode,
  onSetCampaignType,
  setCampaignFetched,
  setCampaignUpdated,
  useCampaignFetched,
  useCampaignUpdated,
  useSelectedCampaign,
  useUserEntry,
} from "@/redux/slice/commonSlice";
import { SocketProvider } from "@/contexts/chatSocket/SocketProvider";
import { useAuth } from "@/contexts/hooks/useAuth";
import { isWhatsAppEnabled } from "@/components/helperFunctions";
import {
  getCampaign,
  getCampaignList,
  getCampaignOption,
  updateAgentCampaign,
} from "@/redux/slice/campaignSlice";
import ActiveList from "@/components/call-center-components/phone/ActiveList";
import ListingTabWhatsapps from "@/components/call-center-components/phone/ListingTabWhatsapps";
/* ============================== PHONE PAGE ============================== */

import OmniActiveList from "@/app/(agent)/call-center/message/omnichannel/omni-activelist"
import OmniConversation from "@/app/(agent)/call-center/message/omnichannel/omni-conversation"

export default function Phone() {
  const [activeId, setActiveId] = useState<string>("2");
  const selectedCampaign = useSelectedCampaign();
  const campaignFetched = useCampaignFetched();
  const campaignUpdated = useCampaignUpdated();
  const userEntry = useUserEntry();
  console.log("userEntry", userEntry);

  const dispatch = useAppDispatch();

  const [initialValues, setInitialValues] = useState<any>({});
  // // RADIO OPTIONS
  const options = [
    { label: "Log In", value: "0", isDisabled: false },
    //{ label: "Break", value: "1", isDisabled: false },
    { label: "Log Out", value: "2", isDisabled: false },
  ];
  const getOptions = (status: string) => {
    if (status === "0") {
      return options;
    } else if (status === "1") {
      let newOption = options.map((x) => {
        return {
          ...x,
          isDisabled: x.value === "2" ? true : false,
        };
      });
      return newOption;
    } else if (status === "2") {
      let newOption = options.map((x) => {
        return {
          ...x,
          isDisabled: x.value === "1" ? true : false,
        };
      });
      return newOption;
    } else {
      return options;
    }
  };

  const onGetCampaign = async () => {
    try {
      const response: any = await dispatch(getCampaignList()).unwrap();
      const res: any = await dispatch(getCampaign({ list: "all" })).unwrap();
      console.log("selectedCampaignselectedCampaign response ", response);
      console.log("selectedCampaignselectedCampaign resss", res);
      if (res && res?.statusCode === 200) {
        let newObj = {};
        let newData: any = [];
        let inboundData =
          res?.data?.inbound_campaign && res?.data?.inbound_campaign.length
            ? res?.data?.inbound_campaign.map((x: any) => {
              return {
                ...x,
                dataType: "inbound",
              };
            })
            : [];
        let outboundData =
          res?.data?.outbound_campaign && res?.data?.outbound_campaign.length
            ? res?.data?.outbound_campaign.map((x: any) => {
              return {
                ...x,
                dataType: "outbound",
              };
            })
            : [];
        let blendedData =
          res?.data?.blended_campaign && res?.data?.blended_campaign.length
            ? res?.data?.blended_campaign.map((x: any) => {
              return {
                ...x,
                dataType: "blended",
              };
            })
            : [];
        let prepareData = [...inboundData, ...outboundData, ...blendedData];

        prepareData.forEach((val: any) => {
          console.log(
            "selectedCampaignselectedCampaign preparedataaaa",
            prepareData
          );
          if (response?.data?.length) {
            response.data?.forEach((value: any) => {
              console.log("selectedCampaignselectedCampaign valuessss", value);
              if (value._id.campaign_uuid === val.uuid) {
                newObj = {
                  ...newObj,
                  [val.uuid]: value?.login_status,
                };
                newData.push({
                  ...val,
                  options: getOptions(value?.login_status) || [],
                });
              }
            });
          } else {
            newObj = { ...newObj, [val.uuid]: "2" };
            newData.push({
              ...val,
              options: getOptions("2") || [],
            });
          }
        });
        console.log("selectedCampaignselectedCampaign newobjj", newObj);
        let Ids: any = [];
        newData?.map((x: any) => {
          Ids.push(x.uuid);
        });
        prepareData.map((val: any) => {
          if (!Ids.includes(val.uuid)) {
            newObj = { ...newObj, [val.uuid]: "2" };
            newData.push({
              ...val,
              options: getOptions("2") || [],
            });
          }
        });
        setInitialValues(newObj);
      }
    } catch (error: any) {
      console.log("Get campaign list Err ---->", error?.message);
    }
  };

  const onGetCampaignOption = async () => {
    try {
      console.log("selectedCampaignselectedCampaign before ");
      const result = await dispatch(
        getCampaignOption({ list: "all" })
      ).unwrap();
      console.log("selectedCampaignselectedCampaign after ", result);

      if (result?.data?.length > 0) {
        dispatch(onSelectCampaignMode(result?.data[0]?.dial_method));
        dispatch(
          onSetCampaignType(
            result?.data[0]?.campaign_type === "0"
              ? "outbound"
              : result.data[0]?.campaign_type === "2"
                ? "blended"
                : "inbound"
          )
        );
        dispatch(onSelectCampaign(result.data[0].uuid));
      }
    } catch (error: any) {
      console.log("Get campaign list Err ---->", error?.message);
    }
  };

  const campaignUpdate = async () => {
    try {
      let payload: any = {
        campaigns_details: [],
        feature: userEntry ? userEntry : "login-entry",
      };
      console.log("initialValues", initialValues);
      Object.entries(initialValues)?.map(([key, val]: any) => {
        let obj: any = {
          campaign_uuid: key,
          login_status: val,
        };
        payload["campaigns_details"].push(obj);
      });
      console.log("selectedCampaignselectedCampaign  payload", payload);
      let res: any = await dispatch(updateAgentCampaign(payload)).unwrap();
      if (res && res.statusCode === 200) {
        // Success(res.data);
        onGetCampaignOption();
        // dispatch(onSelectCampaign("44fafdc6-5a87-47f3-8498-5656953cae6e"))
        // Cookies.set("campaign_modal", "1", { expires: 1 });
        // setIsUpdateLoading(false);
        // liveChatOption(1);
      }
    } catch (error: any) {
      console.log("error while updating campaign", error.message);
    }
  };

  useEffect(() => {
    if (userEntry === "login-entry" && !campaignFetched) {
      dispatch(setCampaignFetched(true));
      onGetCampaign();
    }
  }, [userEntry, campaignFetched]);

  useEffect(() => {
    if (Object.keys(initialValues).length && !campaignUpdated) {
      dispatch(setCampaignUpdated(true));
      campaignUpdate();
    }
  }, [initialValues, campaignUpdated]);

  console.log("selectedCampaignselectedCampaign", selectedCampaign);
  // dispatch(onSelectCampaignMode("2"));
  // dispatch(onSetCampaignType("outbound"));
  // dispatch(onSelectCampaign("44fafdc6-5a87-47f3-8498-5656953cae6e"));
  const { user } = useAuth();

  useEffect(() => {
    if (selectedCampaign) {
      dispatch(
        getActiveUnreadChat({ campaign_uuid: selectedCampaign })
      ).unwrap();
    } else {
      dispatch(onUnSelectCampaign());
    }
  }, [selectedCampaign]);

  const [active, setActive] = useState("whatsapp");

  const tabs = [
    { id: "whatsapp", label: "WhatsApp", subtitle: "Chats", badge: 3 },
    { id: "instagram", label: "Instagram", subtitle: "Messages", badge: 1 },
    { id: "facebook", label: "Facebook", subtitle: "Inbox", badge: 0 },
    // { id: "twitter", label: "Twitter", subtitle: "DMS", badge: 2 },
  ];




  const ActiveAgentsListData = [
    {
      "id": "c1",
      "name": "Shubham Jain",
      "initials": "SJ",
      "message": "Hey, I need help with pricing",
      "time": "2 min ago",
      "status": "online",
      "unread": 2
    },
    {
      "id": "c2",
      "name": "Ayesha Khan",
      "initials": "AK",
      "message": "Can you call me back?",
      "time": "10 min ago",
      "status": "offline",
      "unread": 0
    },
    {
      "id": "c3",
      "name": "Rahul Verma",
      "initials": "RV",
      "message": "Thanks for the update ",
      "time": "1 hr ago",
      "status": "online",
      "unread": 1
    }
  ]



  const ActiveConversationData = [
    {
      "id": "m1",
      "sender": "other",
      "text": "Hello, I want to know more about your services.",
      "timestamp": "10:30 AM"
    },
    {
      "id": "m2",
      "sender": "user",
      "text": "Sure! I’ll be happy to help you ",
      "timestamp": "10:31 AM"
    },
    {
      "id": "m3",
      "sender": "other",
      "text": "What plans do you offer?",
      "timestamp": "10:32 AM"
    },
    {
      "id": "m4",
      "sender": "user",
      "text": "We have Basic, Pro and Enterprise plans.",
      "timestamp": "10:33 AM"
    }
  ]




  const ActiveAgentLeadData = {
    "id": "l1",
    "name": "Shubham Jain",
    "initials": "SJ",
    "email": "shubham.jain@gmail.com",
    "phone": "+91 98765 43210",
    "location": "Indore, India",
    "joined": "15 Aug 2024",
    "history": [
      {
        "title": "WhatsApp Inquiry",
        "date": "10 Sep 2024",
        "time": "11:20 AM"
      },
      {
        "title": "Pricing Discussion",
        "date": "12 Sep 2024",
        "time": "04:45 PM"
      },
      {
        "title": "Follow-up Call Scheduled",
        "date": "14 Sep 2024",
        "time": "02:00 PM"
      }
    ]
  };




  return (
    // chat socket ::yaksh::
    <SocketProvider>
      {/* Tabs header */}
      <div className="flex gap-4 items-center border-b p-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-400 ${active === t.id ? "bg-indigo-50 shadow-sm" : "hover:bg-gray-100"}`}
            aria-pressed={active === t.id}
            role="tab"
            aria-selected={active === t.id}
            tabIndex={0}
          >
            {/* Simple circle as channel indicator */}
            <span
              className={`w-3 h-3 rounded-full ${t.id === "whatsapp"
                ? "bg-green-500"
                : t.id === "instagram"
                  ? "bg-pink-500"
                  : t.id === "facebook"
                    ? "bg-blue-600"
                    : "bg-sky-400"
                }`}>
            </span>


            <div className="text-left">
              <div className="text-sm font-medium">{t.label}</div>
              {/* <div className="text-xs text-gray-500">{t.subtitle}</div> */}
            </div>


            {typeof t.badge === "number" && (
              <span
                className={`ml-2 ml-auto inline-flex items-center justify-center px-2 py-0.5 text-xs rounded-full font-medium ${t.badge > 0 ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-600"
                  }`}
              >
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>


      

      {/* older */}
      {/* <div
        className="grid gap-4 min-h-[calc(100vh-120px)] bg-[#f8f9fc] p-4"
        style={{ gridTemplateColumns: "25% 75%" }}
      > */}
      {/* llll */}
      {/* LEFT PANEL (Now has history instead of ActiveList) */}
      {/* <div className="flex flex-col gap-4 overflow-y-auto "> */}
      {/* <div className="bg-white rounded-2xl shadow-md p-4">
            <WaitingCalls />
          </div> */}

      {/* <div className="bg-white rounded-2xl shadow-md p-5 flex-1 min-h-[360px]">
            <ListingTab activeId={activeId} setActiveId={setActiveId} activeTab="" />
          </div> */}
      {/* <div className="bg-white rounded-2xl shadow-md p-4 min-h-[400px]">
            <ActiveList
              setActiveId={setActiveId}
              sectionClass="h-full"
              sectionBodyClass="h-[calc(100%-2rem)]"
            />
          </div> */}

      {/* {isWhatsAppEnabled(user) && (
            <div className="bg-white rounded-2xl shadow-md p-4 min-h-[200px]">
              <UnreadList sectionClass="h-full" sectionBodyClass="h-[calc(100%-1.5rem)]" />
            </div>
          )} */}
      {/* </div> */}

      {/* RIGHT PANEL */}
      {/* RIGHT PANEL */}
      {/* <div className="flex flex-col gap-4 overflow-y-auto "> */}
      {/* Top Row: ActiveList + LeadInformationTab */}
      {/* <div
            className="grid gap-4"
            style={{ gridTemplateColumns: "68% 30%" }}
          > */}
      {/* <div className="bg-white rounded-2xl shadow-md p-5 flex-1 min-h-[360px]">
              <ListingTabWhatsapps />
            </div> */}
      {/* <div className="bg-white rounded-2xl shadow-md p-4 min-h-[400px]">
              <ActiveList
                setActiveId={setActiveId}
                sectionClass="h-full"
                sectionBodyClass="h-[calc(100%-2rem)]"
              />
            </div> */}
      {/* <div className="bg-white rounded-2xl shadow-md p-4 max-h-[400px]">
              <LeadInformationTab />
            </div>
          </div> */}

      {/* Full-width CrmInformation */}
      {/* <div className="bg-white rounded-2xl shadow-md p-4 min-h-[220px]">
            <CrmInformation />
          </div> */}
      {/* </div> */}
      {/* </div> */}









      {/* new one  */}
      <div
        className="grid gap-0 h-[80vh]"
        style={{ gridTemplateColumns: "25% 50% 25%" }}
      >
        {/* LEFT: Active list */}
        {/* <div className="bg-white border-r border-gray-200 flex flex-col">
          
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Active</h2>
              <button
                className={`flex items-center gap-2 ${
                  active === "whatsapp"
                    ? "bg-emerald-500"
                    : active === "instagram"
                    ? "bg-pink-500"
                    : active === "facebook"
                    ? "bg-[#2563EB]"
                    : "bg-[#38BDF8]"
                } text-white text-sm font-medium px-4 py-2 rounded-full`}
              >
                <span className="text-xl leading-none">+</span>
                <span>Start Conversation</span>
              </button>
            </div>

            <div className="flex-1">
              {ActiveAgentsListData?.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                >
                  
                  <div className="relative">
                    <div
                      className={`w-10 h-10 rounded-full  ${
                        active === "whatsapp"
                          ? "bg-emerald-50 text-emerald-500"
                          : active === "instagram"
                          ? "bg-[#f8f3f6] text-pink-500"
                          : active === "facebook"
                          ? "bg-[#f8f3f6] text-[#2563EB]"
                          : "bg-[#f7f8f9] text-[#38BDF8]"
                      } flex items-center justify-center  font-semibold`}
                    >
                      {c.initials}
                    </div>

                    
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                        c.status == "online"
                          ? active === "whatsapp"
                            ? " bg-emerald-500"
                            : active === "instagram"
                            ? " bg-pink-500"
                            : active === "facebook"
                            ? " bg-[#2563EB]"
                            : " bg-[#38BDF8]"
                          : "bg-yellow-500"
                      }`}
                    ></span>
                  </div>

                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-gray-900 text-sm">
                        {c.name}
                      </p>
                      <span className="text-xs text-gray-400">{c.time}</span>
                    </div>
                    <p className="text-xs text-gray-500">{c.message}</p>
                  </div>

                  
                  {c.unread > 0 && (
                    <span
                      className={`ml-2 w-6 h-6 rounded-full ${
                        active === "whatsapp"
                          ? " bg-emerald-500"
                          : active === "instagram"
                          ? " bg-pink-500"
                          : active === "facebook"
                          ? " bg-[#2563EB]"
                          : " bg-[#38BDF8]"
                      } text-white text-xs flex items-center justify-center`}
                    >
                      {c.unread}
                    </span>
                  )}
                </div>
              ))}
            </div>
            
          </div> */}



        <OmniActiveList
          setActiveId={setActiveId}
          sectionClass="h-full"
          sectionBodyClass="h-[calc(100%-2rem)]"
        />

       

        {/* MIDDLE: Start conversation placeholder */}
        <div className="bg-white border-r border-gray-200 flex flex-col h-full">
          {/* ---------- HEADER ---------- */}

          {/* <div
            className={`px-6 py-2.5 border-b flex items-center gap-3 ${active === "whatsapp"
              ? "bg-[#E3F5EA] border-[#A8E6BF]"
              : active === "instagram"
                ? "bg-[#F7E6EF] border-pink-500"
                : active === "facebook"
                  ? "bg-[#E8F0FE] border-[#2563EB]"
                  : "bg-[#e1edfa] border-[#38BDF8]"
              }`}
          >
            <div className="relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${active === "whatsapp"
                  ? "bg-emerald-50 text-emerald-500"
                  : active === "instagram"
                    ? "bg-[#f8f3f6] text-pink-500"
                    : active === "facebook"
                      ? "bg-[#f8f3f6] text-[#2563EB]"
                      : "bg-[#f7f8f9] text-[#38BDF8]"
                  }`}
              >
                SJ
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${active === "whatsapp"
                  ? "bg-emerald-500"
                  : active === "instagram"
                    ? "bg-pink-500"
                    : active === "facebook"
                      ? "bg-[#2563EB]"
                      : "bg-[#38BDF8]"
                  }`}
              ></span>
            </div>

            <div>
              <h3 className="text-foreground">hello</h3>
              <p className="text-xs text-muted-foreground capitalize">
                pending
              </p>
            </div>
          </div> */}

          {/* ---------- MESSAGES (SCROLLING AREA) ---------- */}
          {/* <div className="flex-1 overflow-y-auto px-6 py-2 space-y-4">
            {ActiveConversationData?.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"
                  } animate-in slide-in-from-bottom-2 duration-300`}
              >
                <div className="flex items-end gap-2 max-w-[70%]">
                  {message.sender === "other" && (
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${active === "whatsapp"
                        ? "bg-emerald-50 text-emerald-500"
                        : active === "instagram"
                          ? "bg-[#f8f3f6] text-pink-500"
                          : active === "facebook"
                            ? "bg-[#f8f3f6] text-[#2563EB]"
                            : "bg-[#f7f8f9] text-[#38BDF8]"
                        }`}
                    >
                      SJ
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-4 py-2 ${message.sender === "other"
                      ? active === "whatsapp"
                        ? "bg-emerald-50"
                        : active === "instagram"
                          ? "bg-[#F7E6EF]"
                          : active === "facebook"
                            ? "bg-[#E8F0FE]"
                            : "bg-[#E1EDFA]"
                      : "bg-[#F5F5F5]"
                      }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <span className="text-xs opacity-60 block mt-1">
                      {message.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div> */}

          {/* ---------- STICKY FOOTER ---------- */}
          {/* <div
            className={`sticky bottom-0 border-t-[3px] ${active === "whatsapp"
              ? "bg-emerald-50 border-emerald-500"
              : active === "instagram"
                ? "bg-[#F7E6EF] border-pink-500"
                : active === "facebook"
                  ? "bg-[#E8F0FE] border-[#2563EB]"
                  : "bg-[#E1EDFA] border-[#38BDF8]"
              }  p-4 z-10`}
          >
            <div className="flex items-center gap-4 max-w-3xl mx-auto">
              <button className="text-gray-700 hover:text-gray-900">
                📎
              </button>
              <button className="text-gray-700 hover:text-gray-900">
                😊
              </button>

              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-white px-4 py-2 rounded-xl shadow-sm outline-none text-gray-700"
              />

              <button
                className={`${active === "whatsapp"
                  ? "bg-emerald-500"
                  : active === "instagram"
                    ? "bg-pink-500"
                    : active === "facebook"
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
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3 4l18 8L3 20l3-8zm0 0h7"
                  />
                </svg>
              </button>
            </div>
          </div> */}
           
          <OmniConversation chatModeType={active} />


        </div>



        {/* RIGHT: Lead Info Section */}
        <div className="bg-white h-full overflow-y-auto px-6 py-6">
          {ActiveAgentLeadData ? (
            <>
              {/* ---- TITLE ---- */}
              <h2 className="text-lg font-semibold text-gray-900 mb-5">
                Lead Information
              </h2>
              {/* ---- AVATAR / NAME ---- */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <div className={`w-20 h-20 rounded-full ${active === "whatsapp"
                    ? "bg-[#E3F5EA] text-green-600"
                    : active === "instagram"
                      ? "bg-[#F7E6EF] text-pink-400"
                      : active === "facebook"
                        ? "bg-[#E8F0FE] text-blue-600"
                        : "bg-[#E8F0FE] text-sky-400"} flex items-center justify-center  text-xl font-bold`}>
                    {ActiveAgentLeadData.initials}
                  </div>
                  {/* Platform badge */}
                  {/* <span
                      className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-sm"
                      title={platformLead.platform}
                    >
                      {platformLead.platformIcon}
                    </span> */}
                </div>

                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                  {ActiveAgentLeadData.name}
                </h3>
                <p className={`text-sm  ${active === "whatsapp"
                  ? " text-green-600"
                  : active === "instagram"
                    ? " text-pink-400"
                    : active === "facebook"
                      ? " text-blue-600"
                      : " text-sky-400"}`}>Online</p>
              </div>
              <hr className="my-4" />
              {/* ---- DETAILS ---- */}
              <div className="space-y-2 text-left text-gray-700">
                <div className="flex gap-3 items-center">
                  <span className="text-md">✉️</span>
                  <span>{ActiveAgentLeadData.email}</span>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-md">📞</span>
                  <span>{ActiveAgentLeadData.phone}</span>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-md">📍</span>
                  <span>{ActiveAgentLeadData.location}</span>
                </div>

                <div className="flex gap-3 items-center">
                  <span className="text-md">📅</span>
                  <span>{ActiveAgentLeadData.joined}</span>
                </div>
              </div>
              {/* ---- Conversation History ---- */}
              <h2 className="text-lg font-semibold mt-8 mb-4">
                Conversation History
              </h2>
              <div className="space-y-4">
                {ActiveAgentLeadData.history.map((h, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-4 rounded-xl border text-left"
                  >
                    <p className="font-semibold">{h.title}</p>

                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                      <span>📆 {h.date}</span>
                      <span>⏰ {h.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* ---- NO DATA FALLBACK ---- */
            <div className="flex flex-col items-center justify-center text-center mt-20">
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-100"></div>
              </div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                No lead information found
              </h2>
              <p className="text-sm text-gray-500 max-w-xs">
                No more lead found from this campaign
              </p>
            </div>
          )}
        </div>
      </div>




    </SocketProvider>
  );
}







