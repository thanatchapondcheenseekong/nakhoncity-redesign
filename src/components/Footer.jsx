import { useState, useEffect } from "react";
import FacebookIcon from "../assets/facebook.png";
import InstagramIcon from "../assets/instagram.png";
import YoutubeIcon from "../assets/youtube.png";
import PhoneIcon from "../assets/phoneCall.png";
import FaxIcon from "../assets/fax.png";
import EmailIcon from "../assets/email.png";
import { apiFetch } from "../api/client";

const DEFAULT_FOOTER = {
  site_name_th: "สำนักงานเทศบาลนครนครศรีธรรมราช",
  site_name_en: "Nakhon Si Thammarat Municipality",
  address: "1082 ถนนราชดำเนิน ตำบลคลัง อำเภอเมืองนครศรีธรรมราช จังหวัดนครศรีธรรมราช 80000",
  phone: "+66-7580-9571",
  fax: "+66-7534-7405",
  email: "saraban@nakhoncity.org",
  social_fb: "https://www.facebook.com/pr.nakhoncity1/",
  social_ig: "https://www.instagram.com/nakhoncity.official/",
  social_yt: "https://www.youtube.com/channel/UCB5t255etCMHr5mOQZEor5A",
};

function Footer() {
  const [settings, setSettings] = useState(DEFAULT_FOOTER);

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
    <footer className="w-full bg-[#246F3D] text-white">
      <div className="relative mx-auto h-[220px] w-full max-w-[1000px] px-5 py-6 sm:h-auto sm:min-h-[250px] sm:max-w-[850px] sm:px-8 sm:pt-10 xl:min-h-[350px] xl:max-w-[1000px] xl:px-10 xl:pt-17">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start sm:gap-6">
          <div className="flex min-w-0 flex-col gap-3 sm:ml-[90px] sm:gap-3 xl:ml-0 xl:gap-4">
            <div>
              <h2 className="text-[13px] font-medium leading-tight sm:text-[13px] xl:text-[20px]">
                {settings.site_name_th}
              </h2>
              <p className="text-[13px] font-medium leading-tight sm:text-[11px] xl:text-[18px]">
                {settings.site_name_en}
              </p>
            </div>

            <div className="text-[11px] font-light leading-relaxed sm:text-[12px] xl:text-[16px]">
              <p>{settings.address}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 xl:gap-5">
              <div className="flex items-center gap-1.5 xl:gap-2">
                <img
                  src={PhoneIcon}
                  alt="Phone"
                  className="h-4 w-4 object-contain sm:h-6 sm:w-6 xl:h-8 xl:w-8"
                />
                <span className="text-[10px] font-light sm:text-[11px] xl:text-[16px]">
                  {settings.phone}
                </span>
              </div>

              <span className="text-[12px] sm:text-[11px] xl:text-[16px]">|</span>

              <div className="flex items-center gap-1.5 xl:gap-2">
                <img
                  src={FaxIcon}
                  alt="Fax"
                  className="h-4 w-4 object-contain sm:h-6 sm:w-6 xl:h-8 xl:w-8"
                />
                <span className="text-[10px] font-light sm:text-[11px] xl:text-[16px]">
                  {settings.fax}
                </span>
              </div>
            </div>

            <a
              href={`mailto:${settings.email}`}
              className="mt-[-5px] flex w-fit items-center gap-1.5 text-[12px] font-light transition-opacity duration-300 hover:opacity-70 sm:text-[11px] xl:mt-[-10px] xl:gap-2 xl:text-[16px]"
            >
              <img
                src={EmailIcon}
                alt="Email"
                className="h-4 w-4 object-contain sm:h-6 sm:w-6 xl:h-8 xl:w-8"
              />
              <span className="font-light underline underline-offset-4 sm:text-[9px] xl:text-[16px]">
                {settings.email}
              </span>
            </a>
          </div>

          <div className="hidden shrink-0 items-start gap-3 pt-0 sm:mt-[40px] sm:flex sm:flex-1 sm:justify-center md:gap-4 xl:mt-[0px] xl:flex-none xl:pt-15">
            <a
              href={settings.social_fb}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:scale-105 hover:opacity-80"
            >
              <img
                src={FacebookIcon}
                alt="Facebook"
                className="h-[48px] w-[48px] object-contain md:h-[50px] md:w-[50px] xl:h-[70px] xl:w-[70px]"
              />
            </a>

            <a
              href={settings.social_ig}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:scale-105 hover:opacity-80"
            >
              <img
                src={InstagramIcon}
                alt="Instagram"
                className="h-[48px] w-[48px] object-contain md:h-[50px] md:w-[50px] xl:h-[70px] xl:w-[70px]"
              />
            </a>

            <a
              href={settings.social_yt}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all duration-300 hover:scale-105 hover:opacity-80"
            >
              <img
                src={YoutubeIcon}
                alt="YouTube"
                className="h-[48px] w-[48px] object-contain md:h-[50px] md:w-[50px] xl:h-[70px] xl:w-[70px]"
              />
            </a>
          </div>
        </div>

        <div className="mt-6 text-center sm:absolute sm:bottom-10 sm:left-0 sm:mt-0 sm:w-full">
          <p className="text-[10px] font-light text-white/70 sm:text-[12px] xl:text-[16px]">
            POWERED BY ICT CENTER
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
