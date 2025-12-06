import SingleProject from "@/components/Pages/Projects/SingleProject";

// Generate static params for all projects
export function generateStaticParams() {
  return [
    { slug: "horizon-tower" },
    { slug: "serene-living" },
    { slug: "the-atrium" },
    { slug: "villa-solace" },
    { slug: "urban-oasis" },
    { slug: "the-glass-house" },
    { slug: "boutique-hotel-noir" },
    { slug: "zen-workspace" },
    { slug: "coastal-retreat" },
  ];
}

const SingleProjectPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  return <SingleProject slug={slug} />;
};

export default SingleProjectPage;
