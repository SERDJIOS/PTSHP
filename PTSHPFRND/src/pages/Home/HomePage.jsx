import React from "react";
import Poster from "../../components/poster/Poster";
import Choice from "../../components/choice/Choice";
import DiscountForm from "../../components/DiscountForm/DiscountForm";
import ChoiceSale from "../../components/choiceSale/ChoiceSale";

export default function HomePage() {
  return (
    <>
      <Poster />
      <Choice />
      <DiscountForm />
      <ChoiceSale />
    </>
  );
}
