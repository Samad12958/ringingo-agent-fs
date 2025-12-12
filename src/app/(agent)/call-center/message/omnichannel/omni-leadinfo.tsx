"use client";
import { useEffect, useState } from "react";
import { useIsCallHangUp } from "@/redux/slice/commonSlice";
import LeadInformation from "@/components/call-center-components/phone/LeadInformation";
import FinishLead from "@/components/call-center-components/phone/FinishLead";

/* ============================== LEAD INFORMATION TAB ============================== */

const OmniLeadInfo = ({chatModeType}) => {
  const [isHangUp, setIsHangUp] = useState<boolean>(false);
  const isCallHangUp = useIsCallHangUp();

  useEffect(() => {
    if (!isCallHangUp) {
      setIsHangUp(false);
    }
  }, [isCallHangUp]);



  return (
    <>
      {isHangUp ? (
        <>
          <FinishLead setIsHangUp={setIsHangUp} />
        </>
      ) : (
        <LeadInformation setIsHangUp={setIsHangUp} chatActive={chatModeType} />
      )}
    </>
  );
};

export default OmniLeadInfo;
