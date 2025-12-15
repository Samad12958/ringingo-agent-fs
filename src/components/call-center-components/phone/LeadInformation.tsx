// "use client";
// import { useEffect, useState, useMemo, useRef } from "react";
// import Legacy from "next/legacy/image";

// // PROJECT IMPORTS
// import { useAppDispatch } from "@/redux/hooks";
// import {
//   onAddLeadNoteId,
//   useAddLeadNoteId,
//   useCampaignMode,
//   useIsCallHangUp,
//   useLeadInfo,
//   useNumberMasking,
//   useSelectedCampaign,
// } from "@/redux/slice/commonSlice";
// import {
//   getAllLeads,
//   useAllLeadDetails,
//   useSingleChatLeadDetails,
//   useSingleLeadDetails,
// } from "@/redux/slice/callCenter/callCenterPhoneSlice";
// import { Button } from "@/components/forms";
// import { NoRecordFound } from "@/components/ui-components";
// import LeadEditModal from "./LeadEditModal";
// import {
//   getActiveUnreadChat,
//   useActiveConversation,
//   useChatMode,
//   useIsActiveChat,
// } from "@/redux/slice/chatSlice";
// import Search from "@/components/pbx-components/phone/Search";

// // THIRD-PARTY IMPORT
// import Cookies from "js-cookie";

// // ASSETS
// const editIcon = "/assets/icons/edit.svg";

// // TYPES
// interface LeadInformationProps {
//   setIsHangUp: any;
// }

// /* ============================== LEAD INFORMATION BOX ============================== */

// const LeadInformation = ({ setIsHangUp }: LeadInformationProps) => {
//   const dispatch = useAppDispatch();

//   // Redux states
//   const selectedCampaign = useSelectedCampaign();
//   const allLeadsDetails = useAllLeadDetails();
//   const campaignMode = useCampaignMode();
//   const singleLeadDetails = useSingleLeadDetails();
//   const singleChatLeadDetails = useSingleChatLeadDetails();
//   const isCallHangUp = useIsCallHangUp();
//   const numberMasking = useNumberMasking();
//   const addLeadNoteId = useAddLeadNoteId();
//   const activeConversation = useActiveConversation();
//   const chatModeType = useChatMode();
//   const isActiveChat = useIsActiveChat();
//   const leadInfo = useLeadInfo();

//   const [data, setData] = useState<any>(null);
//   const [editLead, setEditLead] = useState(false);

//   // ✅ Prevent duplicate API calls
//   const hasFetchedLeads = useRef(false);

//   // Get active lead details depending on chat/call
//   const currentLeadDetails = useMemo(() => {
//     if (activeConversation?.user_uuid && isActiveChat) {
//       return singleChatLeadDetails;
//     }
//     return singleLeadDetails;
//   }, [activeConversation?.user_uuid, isActiveChat, singleChatLeadDetails, singleLeadDetails]);

//   // Fetch leads only when campaign + mode are truly ready
//   useEffect(() => {
//     const leadInfoCookie = Cookies.get("lead_information");

//     if (
//       !hasFetchedLeads.current && // ✅ only once
//       selectedCampaign &&
//       (campaignMode === "0" || campaignMode === "2") &&
//       leadInfoCookie === "0"
//     ) {
//       hasFetchedLeads.current = true; // lock to prevent rerun
//       dispatch(
//         getAllLeads({
//           campaign_uuid: selectedCampaign,
//           campaign_mode: campaignMode,
//         })
//       )
//         .unwrap()
//         .catch((err) => {
//           console.log("Get lead Info Err--->", err?.message);
//         });
//     }
//   }, [selectedCampaign, campaignMode, dispatch]);

//   // Decide which data to show
//   useEffect(() => {
//     if (currentLeadDetails && Object.keys(currentLeadDetails).length) {
//       setData(currentLeadDetails);
//     } else if (allLeadsDetails && allLeadsDetails.length) {
//       setData(allLeadsDetails[0]);
//     } else {
//       // 🔑 only clear when nothing available at all
//       setData(null);
//     }
//   }, [currentLeadDetails, allLeadsDetails]);

//   useEffect(() => {
//     dispatch(getActiveUnreadChat({ campaign_uuid: selectedCampaign })).unwrap();
//   }, [editLead]);

//   const checkSelectedCampaign = () => {
//     return chatModeType === "pbx" ? !!selectedCampaign : true;
//   };

//   const showLeadInformation = () => {
//     return checkSelectedCampaign() && leadInfo && !!data;
//   };

//   const renderLeadInformation = () => {
//     return (
//       <div className="border-dark-800 bg-white h-[42vh]">
//         <div className="bg-layout 3xl:px-6 py-2.5 px-4 flex justify-between items-center h-[5.8vh]">
//           <span className="3xl:text-base text-xs text-heading font-bold">
//             Lead Information
//           </span>
//           {showLeadInformation() && (
//             <div
//               className="relative h-[14px] w-[14px] 3xl:w-[16px] 3xl:h-[16px] cursor-pointer mr-2"
//               onClick={() => setEditLead(true)}
//             >
//               <Legacy src={editIcon} alt="edit" layout="fill" />
//             </div>
//           )}
//         </div>
//         <div className="h-[36.2vh]">
//           {showLeadInformation() ? (
//             <div className="3xl:pt-2 pt-1 3xl:pb-2 pb-1 rounded-b-lg">
//               <div className="px-4">
//                 {/* Name + Actions */}
//                 <div className="py-1 flex justify-between items-center">
//                   <label className="3xl:text-sm text-xs font-bold text-heading">
//                     {(data?.first_name || "") + " " + (data?.last_name || "")}
//                   </label>
//                   {activeConversation?.user_uuid && isActiveChat ? (
//                     <Button
//                       text={"End Chat"}
//                       className="px-2 py-1 rounded-md"
//                       onClick={() => {
//                         setIsHangUp(true);
//                         !!!addLeadNoteId &&
//                           dispatch(onAddLeadNoteId(data?.lead_management_uuid));
//                       }}
//                     />
//                   ) : (
//                     <>
//                       {isCallHangUp && Cookies.get("is_call_start") === "1" ? (
//                         <Button
//                           text={"Finish Lead"}
//                           className="px-2 py-1 rounded-md bg-[#4DA6FF]"
//                           onClick={() => {
//                             setIsHangUp(true);
//                             !!!addLeadNoteId &&
//                               dispatch(onAddLeadNoteId(data?.lead_management_uuid));
//                           }}
//                         />
//                       ) : !isCallHangUp &&
//                         Cookies.get("is_call_start") === "0" ? (
//                         <Button
//                           text="In Progress"
//                           className="px-2 py-1 rounded-md"
//                         />
//                       ) : null}
//                     </>
//                   )}
//                 </div>

//                 {/* Lead Info Fields */}
//                 <div className="grid grid-cols-5">
//                   {[
//                     ["Email", data?.email],
//                     [
//                       "Phone No",
//                       data?.phone_number
//                         ? numberMasking
//                           ? Array.from(data?.phone_number).length > 4
//                             ? Array.from(data?.phone_number).fill("X", 2, -2).join("")
//                             : Array.from(data?.phone_number).fill("X", 1, -1).join("")
//                           : data?.phone_number
//                         : "",
//                     ],
//                     ["Alternate Phone No", data?.alternate_phone_number],
//                     [
//                       "Gender",
//                       data?.gender === "0"
//                         ? "Male"
//                         : data?.gender === "1"
//                           ? "Female"
//                           : data?.gender || "",
//                     ],
//                     ["Description", data?.description],
//                     ["Address", data?.address],
//                   ].map(([label, value], idx) => (
//                     <div key={idx} className="contents">
//                       <div className="col-span-2">
//                         <span className="3xl:text-xs text-[11px] text-heading">
//                           {label}:
//                         </span>
//                       </div>
//                       <div className="col-span-3">
//                         <span className="3xl:text-xs text-[11px] text-txt-primary">
//                           {value}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <NoRecordFound
//               title="No lead information found"
//               description={
//                 selectedCampaign
//                   ? "No more lead found from this campaign"
//                   : "Select campaign to view data"
//               }
//               imageClass="!h-24 !w-24"
//               topImageClass="pt-0"
//             />
//           )}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <>
//       {showLeadInformation() || chatModeType !== "pbx" ? renderLeadInformation() : <Search />}
//       {editLead && (
//         <LeadEditModal
//           editData={data}
//           visible={editLead}
//           onCancleClick={() => setEditLead(false)}
//         />
//       )}
//     </>
//   );
// };

// export default LeadInformation;






"use client";
import { useEffect, useState, useMemo, useRef } from "react";
import Legacy from "next/legacy/image";

// PROJECT IMPORTS
import { useAppDispatch } from "@/redux/hooks";
import {
  onAddLeadNoteId,
  useAddLeadNoteId,
  useCampaignMode,
  useIsCallHangUp,
  useLeadInfo,
  useNumberMasking,
  useSelectedCampaign,
} from "@/redux/slice/commonSlice";
import {
  getAllLeads,
  useAllLeadDetails,
  useSingleChatLeadDetails,
  useSingleLeadDetails,
} from "@/redux/slice/callCenter/callCenterPhoneSlice";
import { Button } from "@/components/forms";
import { NoRecordFound } from "@/components/ui-components";
import LeadEditModal from "@/components/call-center-components/phone/LeadEditModal";
import {
  getActiveUnreadChat,
  useActiveConversation,
  useChatMode,
  useIsActiveChat,
} from "@/redux/slice/chatSlice";
import Search from "@/components/pbx-components/phone/Search";

// THIRD-PARTY IMPORT
import Cookies from "js-cookie";
// import OmniLeadEditModal from "./OmniLeadEditModal";

// ASSETS
const editIcon = "/assets/icons/edit.svg";

// TYPES
interface LeadInformationProps {
  setIsHangUp: any;
  chatActive: any;
}

/* ============================== LEAD INFORMATION BOX ============================== */

const LeadInfo = ({ setIsHangUp, chatActive }: LeadInformationProps) => {
  const dispatch = useAppDispatch();

  // Redux states
  const selectedCampaign = useSelectedCampaign();
  const allLeadsDetails = useAllLeadDetails();
  const campaignMode = useCampaignMode();
  const singleLeadDetails = useSingleLeadDetails();
  const singleChatLeadDetails = useSingleChatLeadDetails();
  const isCallHangUp = useIsCallHangUp();
  const numberMasking = useNumberMasking();
  const addLeadNoteId = useAddLeadNoteId();
  const activeConversation = useActiveConversation();
  const chatModeType = useChatMode();
  const isActiveChat = useIsActiveChat();
  const leadInfo = useLeadInfo();

  const [data, setData] = useState<any>(null);
  const [editLead, setEditLead] = useState(false);
  console.log("datadatadatadata", data);

  // ✅ Prevent duplicate API calls
  const hasFetchedLeads = useRef(false);

  // Get active lead details depending on chat/call
  const currentLeadDetails = useMemo(() => {
    if (activeConversation?.user_uuid && isActiveChat) {
      return singleChatLeadDetails;
    }
    return singleLeadDetails;
  }, [activeConversation?.user_uuid, isActiveChat, singleChatLeadDetails, singleLeadDetails]);

  // Fetch leads only when campaign + mode are truly ready
  useEffect(() => {
    const leadInfoCookie = Cookies.get("lead_information");

    if (
      !hasFetchedLeads.current && // ✅ only once
      selectedCampaign &&
      (campaignMode === "0" || campaignMode === "2") &&
      leadInfoCookie === "0"
    ) {
      hasFetchedLeads.current = true; // lock to prevent rerun
      dispatch(
        getAllLeads({
          campaign_uuid: selectedCampaign,
          campaign_mode: campaignMode,
        })
      )
        .unwrap()
        .catch((err) => {
          console.log("Get lead Info Err--->", err?.message);
        });
    }
  }, [selectedCampaign, campaignMode, dispatch]);

  // Decide which data to show
  useEffect(() => {
    if (currentLeadDetails && Object.keys(currentLeadDetails).length) {
      setData(currentLeadDetails);
    } else if (allLeadsDetails && allLeadsDetails.length) {
      setData(allLeadsDetails[0]);
    } else {
      // 🔑 only clear when nothing available at all
      setData(null);
    }
  }, [currentLeadDetails, allLeadsDetails]);

  useEffect(() => {
    dispatch(getActiveUnreadChat({ campaign_uuid: selectedCampaign })).unwrap();
  }, [editLead]);

  const checkSelectedCampaign = () => {
    return chatModeType === "pbx" ? !!selectedCampaign : true;
  };

  const showLeadInformation = () => {
    return checkSelectedCampaign() && leadInfo && !!data;
  };

  const renderLeadInformation = () => {
    const fullName = `${data?.first_name || ""} ${data?.last_name || ""}`.trim();

    const platformLead = {
      name: fullName,
      initials: fullName
        ? fullName
          .split(" ")
          .map((word) => word[0]?.toUpperCase())
          .join("")
        : "NA",
      email: data?.email || "N/A",
      phone: data?.phone_number || "N/A",
      location: data?.address || "N/A",
      joined: data?.created_at
        ? new Date(data?.created_at).toLocaleDateString()
        : "N/A",
      history: [], // keeping empty because we don’t have chat logs here
    };


    return (
      <div className="bg-white h-full px-6 py-6 rounded-lg shadow-sm">

        {/* TITLE & EDIT ICON */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Lead Information
          </h2>

          {showLeadInformation() && (
            <div
              className="relative h-5 w-5 cursor-pointer"
              onClick={() => setEditLead(true)}
            >
              <Legacy src={editIcon} alt="edit" layout="fill" />
            </div>
          )}
        </div>

        {/* SHOW DATA */}
        {showLeadInformation() ? (
          <>
            {/* Avatar */}
            <div className="flex flex-col items-center mb-6">

              <div
                className={`
    w-20 h-20 rounded-full flex items-center justify-center text-xl font-bold
    ${chatActive === "whatsapp"
                    ? "bg-emerald-500 text-white"
                    : chatActive === "instagram"
                      ? "bg-pink-500 text-white"
                      : chatActive === "facebook"
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#38BDF8] text-white"
                  }
  `}
              >
                {platformLead.initials}
              </div>


              <h3 className="mt-4 text-xl font-semibold text-center text-gray-900">
                {platformLead.name}
              </h3>

              <p
                className={`
    text-sm
    ${chatActive === "whatsapp"
                    ? "text-emerald-600"
                    : chatActive === "instagram"
                      ? "text-pink-500"
                      : chatActive === "facebook"
                        ? "text-[#2563EB]"
                        : "text-sky-400"
                  }
  `}
              >
                Online
              </p>

            </div>

            <hr className="my-4" />

            {/* DETAILS */}
            <div className="space-y-3 text-gray-700">
              <div className="flex gap-3 items-center">
                <span>✉️</span>
                <span>{platformLead.email}</span>
              </div>

              <div className="flex gap-3 items-center">
                <span>📞</span>
                <span>{platformLead.phone}</span>
              </div>

              <div className="flex gap-3 items-center">
                <span>📍</span>
                <span>{platformLead.location}</span>
              </div>

              <div className="flex gap-3 items-center">
                <span>📅</span>
                <span>{platformLead.joined}</span>
              </div>
            </div>

            {/* BUTTON LOGIC — unchanged */}
            <div className="mt-6 flex justify-center">
              {activeConversation?.user_uuid && isActiveChat ? (
                <Button
                  text={"End Chat"}
                  className="px-3 py-1 rounded-md"
                  onClick={() => {
                    setIsHangUp(true);
                    !!!addLeadNoteId &&
                      dispatch(onAddLeadNoteId(data?.lead_management_uuid));
                  }}
                />
              ) : (
                <>
                  {isCallHangUp && Cookies.get("is_call_start") === "1" ? (
                    <Button
                      text={"Finish Lead"}
                      className="px-3 py-1 bg-blue-500 text-white rounded-md"
                      onClick={() => {
                        setIsHangUp(true);
                        !!!addLeadNoteId &&
                          dispatch(onAddLeadNoteId(data?.lead_management_uuid));
                      }}
                    />
                  ) : !isCallHangUp &&
                    Cookies.get("is_call_start") === "0" ? (
                    <Button
                      text="In Progress"
                      className="px-3 py-1 rounded-md"
                    />
                  ) : null}
                </>
              )}
            </div>
          </>
        ) : (
          <div className="div h-full flex justify-center items-center text-center">
            <p>No more lead found from this campaign</p>
          </div>
        )}
      </div>
    );




  };


  return (
    <>
      {showLeadInformation() || chatModeType !== "pbx" ? renderLeadInformation() : <Search />}
      {editLead && (
        <LeadEditModal
          editData={data}
          visible={editLead}
          onCancleClick={() => setEditLead(false)}
        />
      )}
    </>
  );
};

export default LeadInfo