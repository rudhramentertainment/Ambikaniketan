import React from "react";
import { useTranslation } from "react-i18next";
import SevaAbout from "./ui/SevaAbout";

const AboutNursing = () => {
  const { t } = useTranslation();
  // aboutNursing.p1-p3 are still lorem-ipsum placeholders in all locales; show the real card copy until the trust supplies text.
  const blocks = [{ text: t("charitableSection.cards.nursingDesc") }, { text: t("charitableSection.cards.nursingTag") }];
  return <SevaAbout title={t("aboutNursing.title")} blocks={blocks} donate="/nursinghospitaldonation" />;
};

export default AboutNursing;
