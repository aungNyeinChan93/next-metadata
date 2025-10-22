import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "testing metadata",
  description: "Desc metadata",
  keywords: ["metadata", "test"],
  authors: { name: "chan" },
  openGraph: {
    title: "Best pratics metadata",
    description:
      "what is metadata? metadata is data about data that can also known information of data",
    type: "website",
  },
  twitter: {
    // card: "app",
    creator: "aung",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const MetadataPage = async () => {
  return (
    <React.Fragment>
      <main>
        <p>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Explicabo,
          iste vel quis pariatur quam beatae facilis? Nesciunt necessitatibus
          odio quibusdam sed doloribus eum, quod officia nihil libero beatae,
          commodi esse.
        </p>

        {/* {Math.min(999, 1999)} */}
        {Math.max(1, Math.min(100, Math.floor(Math.random() * 100)))}
      </main>
    </React.Fragment>
  );
};

export default MetadataPage;
