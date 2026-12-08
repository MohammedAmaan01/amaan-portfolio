export type PipelineStep = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  tag: string;
};

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
};

/**
 * Case-study content for SeaTrace.
 * Every claim here comes from the team's own description of the build.
 * No metrics, benchmarks or user numbers are asserted.
 */
export const seatrace = {
  slug: "seatrace",
  name: "SeaTrace",
  status: "Hackathon prototype · live demo",
  oneLiner:
    "AI-powered maritime oil-spill detection, drift analysis and vessel attribution using Sentinel-1 SAR imagery and AIS data.",
  teamNote: "Built by a team of three.",
  team: [
    { name: "Manik Manohar", role: "Team lead" },
    { name: "Yeruva Shamsmitha", role: "Team" },
    { name: "Mohammed Amaan", role: "SAR detection & AI verification" },
  ],
  demoNote:
    "The live demo runs on a free Render instance, so it may take a moment to wake up.",
  demoUrl: "https://seatrace.onrender.com",
  repoUrl: "https://github.com/Manik-Manohar/SeaTrace",
  exampleRun: {
    count: 4,
    label: "AI-verified spill candidates",
    body: "In the recorded example run, four AI-verified candidates were taken through the full workflow: detection, verification, slick analysis, drift hindcasting, source estimation, AIS correlation and vessel ranking.",
    caveat:
      "That is a walkthrough of one run, not a model-performance result. No precision, recall or accuracy figures are claimed.",
  },
  pipeline: [
    {
      id: "detection",
      title: "SAR detection",
      summary: "Sentinel-1 radar scenes are scanned for spill candidates.",
      detail:
        "Oil smooths the sea surface and shows up as a dark patch in SAR backscatter. The detection stage turns a scene into a set of candidates rather than a conclusion.",
      tag: "Sentinel-1 · Rasterio",
    },
    {
      id: "verification",
      title: "AI verification",
      summary: "A ResNet-18 classifier reviews each candidate.",
      detail:
        "Not every dark patch is oil — wind shadows, low-wind zones and look-alikes exist. The classifier scores candidates and Grad-CAM highlights the region the decision leaned on.",
      tag: "PyTorch · Grad-CAM",
    },
    {
      id: "slick",
      title: "Slick analysis",
      summary: "Verified slicks are characterised before drift is modelled.",
      detail:
        "Only candidates that survive verification move forward. The slick itself becomes the input to the drift stage instead of the raw detection.",
      tag: "Analysis stage",
    },
    {
      id: "drift",
      title: "Drift hindcasting",
      summary: "The slick is traced backwards to where it likely came from.",
      detail:
        "A first-order drift model runs the slick backwards in time, producing an estimated release window and source area rather than a single point.",
      tag: "First-order model",
    },
    {
      id: "source",
      title: "Source estimation",
      summary: "The hindcast narrows to a probable origin area.",
      detail:
        "The backwards trace gives investigators a place and time window to test against vessel traffic.",
      tag: "Estimation",
    },
    {
      id: "ais",
      title: "AIS correlation",
      summary: "Vessel tracks are compared with the estimated source.",
      detail:
        "Global Fishing Watch AIS data supplies vessel positions. Tracks that pass the source area inside the release window become relevant.",
      tag: "Global Fishing Watch",
    },
    {
      id: "ranking",
      title: "Vessel ranking",
      summary: "Candidates are ranked as leads, not verdicts.",
      detail:
        "Ranking orders vessels for a human to investigate. It is an investigation aid, and it cannot establish responsibility on its own.",
      tag: "Ranked leads",
    },
    {
      id: "dashboard",
      title: "Investigation dashboard",
      summary: "Map, evidence and ranked vessels in one view.",
      detail:
        "A Leaflet dashboard brings the detected slick, the hindcast and the AIS tracks together so a reviewer can follow the chain of evidence.",
      tag: "FastAPI · Leaflet",
    },
  ] satisfies PipelineStep[],
  shots: [
    {
      src: "/seatrace/dashboard-zoomed.png",
      alt: "SeaTrace dashboard zoomed into a detected slick with surrounding vessel traffic",
      caption: "Dashboard, zoomed in on one detected slick.",
      wide: true,
    },
    {
      src: "/seatrace/candidate-3-investigation.png",
      alt: "SeaTrace investigation view for candidate 3",
      caption: "Candidate 3 opened as an investigation.",
    },
    {
      src: "/seatrace/candidate-8-investigation.png",
      alt: "SeaTrace investigation view for candidate 8",
      caption: "Candidate 8 opened as an investigation.",
    },
  ] satisfies Shot[],
  heroShot: {
    src: "/seatrace/dashboard-overview.png",
    alt: "SeaTrace investigation dashboard showing detected spill candidates, drift and AIS vessel tracks on a map",
  },
  preview: {
    src: "/seatrace/preview.mp4",
    poster: "/seatrace/dashboard-overview.png",
    alt: "Screen recording of the SeaTrace investigation dashboard",
  },
  built: [
    {
      title: "SAR detection stage",
      body: "The first half of the pipeline: turning Sentinel-1 SAR imagery into candidate slicks that the rest of the system can reason about. Everything downstream depends on this stage surfacing the right regions.",
      tag: "Python · Rasterio · Sentinel-1",
    },
    {
      title: "ResNet-18 verification",
      body: "A PyTorch classifier that reviews candidates before they are treated as spills. It is the filter between a dark patch and an investigation, trained on SAR chips rather than natural images.",
      tag: "PyTorch · ResNet-18",
    },
    {
      title: "Grad-CAM explainability",
      body: "A verification score alone is not reviewable. Grad-CAM produces a heatmap of the region the network responded to, so a human can judge whether the model was looking at the slick or at an artefact.",
      tag: "Grad-CAM",
    },
  ],
  limitations: [
    {
      title: "Attribution is a ranked aid",
      body: "AIS correlation narrows the field to vessels worth investigating. It does not prove who discharged anything, and the ranking should never be presented as a finding of responsibility.",
    },
    {
      title: "The drift model is first-order",
      body: "Hindcasting uses a simplified drift model. Real surface transport depends on currents, wind and weathering that a first-order model only approximates, so the source estimate is an area, not a point.",
    },
    {
      title: "One example run",
      body: "The workflow is demonstrated on a single run of four verified candidates. That shows the pipeline works end to end; it does not measure how often the model is right.",
    },
  ],
  next: [
    "Validate the drift hindcast against slicks with known release points.",
    "Add reviewer feedback so attribution confidence can be calibrated over time.",
    "Evaluate detection and verification on a labelled set instead of one example run.",
  ],
};
