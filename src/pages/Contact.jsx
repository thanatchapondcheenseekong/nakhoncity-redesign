import { useState, useEffect } from "react";
import PhoneIcon from "../assets/phoneCall2.png";
import FaxIcon from "../assets/fax2.png";
import EmailIcon from "../assets/email2.png";
import InstagramIcon from "../assets/instagram.png";
import FacebookIcon from "../assets/facebook.png";
import YoutubeIcon from "../assets/youtube.png";
import { apiFetch } from "../api/client";

const DEFAULT_SETTINGS = {
  address: "1082 ถนนราชดำเนิน ตำบลคลัง อำเภอเมืองนครศรีธรรมราช จังหวัดนครศรีธรรมราช 80000",
  phone: "+66-7580-9571",
  fax: "+66-7534-7405",
  email: "saraban@nakhoncity.org",
  map: "https://www.google.com/maps?q=8.4312316,99.9631116&z=17&output=embed",
  social_fb: "https://www.facebook.com/pr.nakhoncity1/",
  social_fb_name: "ศูนย์ประชาสัมพันธ์ สำนักงานเทศบาลนครนครศรีธรรมราช",
  social_ig: "https://www.instagram.com/nakhoncity.official/",
  social_ig_name: "nakhoncity.official",
  social_yt: "https://www.youtube.com/channel/UCB5t255etCMHr5mOQZEor5A",
  social_yt_name: "เทศบาลนครนครศรีธรรมราช",
};

function Contact() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);

  useEffect(() => {
    apiFetch("get_settings.php")
      .then((data) => {
        if (data?.settings) {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <main className="min-h-[500px] px-5 py-8 sm:px-10 lg:px-20">
      <h1 className="mt-4 text-center text-lg font-semibold underline decoration-[#1EAA44] decoration-4 underline-offset-[12px] sm:mt-8 sm:text-xl xl:mt-10 xl:text-2xl xl:underline-offset-[15px]">
        ติดต่อ
      </h1>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-10 lg:mt-14 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
        <div className="flex w-full flex-col items-start pl-4 sm:pl-14 lg:w-1/2 lg:pl-10">
          <p className="text-sm font-semibold sm:text-base xl:text-2xl">
            ติดต่อเราได้ที่
          </p>

          <p className="mt-3 text-xs sm:text-sm xl:mt-5 xl:text-lg">
            {settings.address}
          </p>

          <p className="mt-4 flex items-center text-xs sm:text-sm xl:text-lg">
            <img
              src={PhoneIcon}
              alt="PhoneIcon"
              className="mr-2.5 inline-block h-6 w-6 shrink-0 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
            />
            {settings.phone}
          </p>

          <p className="mt-2.5 flex items-center text-sm sm:text-base lg:text-lg">
            <img
              src={FaxIcon}
              alt="FaxIcon"
              className="mr-2.5 inline-block h-6 w-6 shrink-0 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
            />
            {settings.fax}
          </p>

          <p className="mt-2.5 flex items-center text-sm sm:text-base lg:text-lg">
            <img
              src={EmailIcon}
              alt="EmailIcon"
              className="ml-0.5 mr-3 inline-block h-5 w-5 shrink-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7"
            />
            {settings.email}
          </p>

          <p className="mt-10 text-base font-medium sm:text-lg lg:mt-14 lg:text-xl">
            ติดตามเรา
          </p>

          <a
            href={settings.social_fb}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center text-left text-sm transition-opacity duration-300 hover:underline hover:opacity-70 active:opacity-50 sm:text-base lg:text-lg"
          >
            <img
              src={FacebookIcon}
              alt="FacebookIcon"
              className="mr-3 inline-block h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10"
            />
            <span>{settings.social_fb_name}</span>
          </a>

          <a
            href={settings.social_ig}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center text-left text-sm transition-opacity duration-300 hover:underline hover:opacity-70 active:opacity-50 sm:text-base lg:text-lg"
          >
            <img
              src={InstagramIcon}
              alt="InstagramIcon"
              className="mr-3 inline-block h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10"
            />
            <span>{settings.social_ig_name}</span>
          </a>

          <a
            href={settings.social_yt}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center text-left text-sm transition-opacity duration-300 hover:underline hover:opacity-70 active:opacity-50 sm:text-base lg:text-lg"
          >
            <img
              src={YoutubeIcon}
              alt="YoutubeIcon"
              className="mr-3 inline-block h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10"
            />
            <span>{settings.social_yt_name}</span>
          </a>
        </div>

        <div className="mb-10 w-full lg:mb-20 lg:w-1/2">
          <div className="h-[300px] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-md sm:h-[380px] lg:h-[500px]">
            <iframe
              title="แผนที่สำนักงานเทศบาลนครนครศรีธรรมราช"
              src={settings.map}
              className="h-full w-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Contact;
