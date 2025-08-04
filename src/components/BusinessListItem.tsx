
import { useState } from "react";
import BusinessCard from "@/components/BusinessCard";
import ServiceModal from "@/components/ServiceModal";

interface BusinessListItemProps {
  business: any;
}

const BusinessListItem = ({ business }: BusinessListItemProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <BusinessCard
        business={business}
        onClick={() => setIsModalOpen(true)}
      />
      
      <ServiceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        business={business}
      />
    </>
  );
};

export default BusinessListItem;
