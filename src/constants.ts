import { ForensicDomain } from "./types";

export const FORENSIC_DOMAINS: ForensicDomain[] = [
  {
    id: "crime-scene",
    title: "Crime Scene Management",
    description: "Initial response, cordoning, and systematic documentation of the scene.",
    icon: "LayoutGrid",
    highlighted: true,
    evidenceTypes: [
      {
        id: "cordon-tape",
        title: "Initial Cordoning",
        description: "Securing the perimeter to prevent contamination of evidence.",
        videoUrl: "https://www.youtube.com/embed/placeholder1",
        protocols: {
          collection: ["Identify primary and secondary scene boundaries", "Establish a secure entry log", "Set up common approach paths"],
          preservation: ["Ensure tape is visible and secure", "Guard entry points 24/7", "Minimize movement within the cordon"],
          risks: ["Unauthorized personnel entry", "Weather elements affecting the scene", "Loss of chain of custody log"]
        }
      }
    ]
  },
  {
    id: "biological",
    title: "Biological & DNA",
    description: "Handling of organic materials like blood, saliva, and hair fibers.",
    icon: "Dna",
    evidenceTypes: [
      {
        id: "blood-samples",
        title: "Blood Samples",
        description: "Collection of fresh blood, dried stains, or stained materials.",
        videoUrl: "https://www.youtube.com/embed/placeholder_blood",
        protocols: {
          collection: [
            "Fresh blood: Collect using sterile syringe or disposable pipette.",
            "Dried stains: Use a sterile swab moistened with distilled water.",
            "Stained material: Cut the affected area if sample cannot be swabbed.",
            "Document position and pattern before collection."
          ],
          preservation: [
            "Store in paper packaging once dry to prevent mold.",
            "Refrigerate fresh liquid samples immediately.",
            "Avoid plastic bags for long-term storage."
          ],
          risks: ["Degradation from humidity", "Contamination from external DNA", "Bacterial growth in wet samples"]
        }
      },
      {
        id: "semen-samples",
        title: "Semen Samples",
        description: "Handling liquid semen and dried semen stains for DNA analysis.",
        videoUrl: "https://www.youtube.com/embed/placeholder_semen",
        protocols: {
          collection: [
            "Collect liquid using a sterile pipette.",
            "For dried stains, use a sterile swab or collect the entire stained substrate.",
            "Use UV light (Alternative Light Source) to locate latent stains."
          ],
          preservation: ["Air dry thoroughly before packaging", "Package in breathable paper containers", "Keep cool and dry"],
          risks: ["Extreme sensitivity to heat", "Bacterial decomposition", "Loss of sperm cell morphology"]
        }
      },
      {
        id: "tissue-samples",
        title: "Flesh & Body Tissue",
        description: "Recovery and preservation of wet tissue samples.",
        videoUrl: "https://www.youtube.com/embed/placeholder_tissue",
        protocols: {
          collection: ["Use sterile scalpels or tweezers", "Collect sufficient volume for toxicology and DNA", "Keep samples separate to avoid cross-linkage"],
          preservation: ["Place in sterile containers with saline or fixative as per lab directive", "Freeze for long-term DNA preservation", "Label anatomical origin clearly"],
          risks: ["Rapid putrefaction", "Chemical contamination", "Enzymatic degradation"]
        }
      },
      {
        id: "bones-teeth",
        title: "Bones and Teeth",
        description: "Handling wet, semi-dry, or dry skeletal remains.",
        videoUrl: "https://www.youtube.com/embed/placeholder_bones",
        protocols: {
          collection: ["Recover intact bones whenever possible", "Teeth should be collected within the jaw if present", "Map skeletal position in situ"],
          preservation: ["Keep dry bones in paper bags", "Do not clean or wash bones at the scene", "Handle with extreme care to avoid mechanical damage"],
          risks: ["Fragility of aged remains", "UV damage to DNA", "Moisture causing fungal growth"]
        }
      },
      {
        id: "hair-samples",
        title: "Hair Samples",
        description: "Collection of hair with roots or hair mixed with body fluids.",
        videoUrl: "https://www.youtube.com/embed/placeholder_hair",
        protocols: {
          collection: ["Use clean tweezers to pick up individual hairs", "Prioritize hairs with visible roots (follicular tags)", "Place in paper bindles or glassine envelopes"],
          preservation: ["Store at room temperature in a dry environment", "Avoid tape lifts if roots are needed for nuclear DNA"],
          risks: ["Environmental contamination", "Static electricity causing loss of sample", "Loss of root material during handling"]
        }
      },
      {
        id: "vomit-samples",
        title: "Vomit Samples",
        description: "Collecting liquid or solid vomit for toxicological analysis.",
        videoUrl: "https://www.youtube.com/embed/placeholder_vomit",
        protocols: {
          collection: ["Scoop solid material into wide-mouth sterile jars", "Pipette liquid portions directly", "Include several ounces if possible"],
          preservation: ["Seal tightly to prevent odor and leakage", "Refrigerate immediately", "Document any visible pills or foreign objects"],
          risks: ["Highly acidic nature causing rapid degradation", "Hazardous bio-aerosols", "Fermentation"]
        }
      },
      {
        id: "saliva-samples",
        title: "Saliva Samples",
        description: "Swabbing for saliva and recovery of liquid saliva.",
        videoUrl: "https://www.youtube.com/embed/placeholder_saliva",
        protocols: {
          collection: ["Use 'buccal swab' technique for known samples", "Swab items likely to have saliva (bottles, masks, stamps)", "Air dry swabs before packaging"],
          preservation: ["Store dry in paper envelopes", "Refrigerate liquid samples", "Avoid UV exposure"],
          risks: ["Dilution by environmental moisture", "Oral bacteria interfering with DNA", "Friction loss from items"]
        }
      },
      {
        id: "urine-samples",
        title: "Urine Samples",
        description: "Collecting liquid urine and dried urine stains.",
        videoUrl: "https://www.youtube.com/embed/placeholder_urine",
        protocols: {
          collection: ["Collect liquid urine in sterile leak-proof cups", "For stains, swab or cut the material", "Minimum 30ml required for toxicology"],
          preservation: ["Refrigerate immediately", "Avoid additives unless specified by lab", "Ensure airtight seal"],
          risks: ["Rapid pH changes", "Ammonia buildup", "Loss of metabolites over time"]
        }
      },
      {
        id: "nail-samples",
        title: "Nail Samples",
        description: "Nail clippings and material scraped from under nails.",
        videoUrl: "https://www.youtube.com/embed/placeholder_nails",
        protocols: {
          collection: ["Use sterile nail clippers", "Perform scrapings over a clean paper bindle", "Package each hand separately"],
          preservation: ["Store in dry paper bindles", "Keep at room temperature"],
          risks: ["Low DNA yield", "External contamination of the surface", "Sample loss during scraping"]
        }
      },
      {
        id: "vaginal-fluid",
        title: "Vaginal Fluid Samples",
        description: "Fluid stains and swab samples from forensic medical exams.",
        videoUrl: "https://www.youtube.com/embed/placeholder_vaginal",
        protocols: {
          collection: ["Usually collected using a SANE kit", "Use sterile tipped swabs", "Document any physical trauma concurrently"],
          preservation: ["Dry swabs thoroughly", "Package in breathable kits", "Refrigerate as per kit instructions"],
          risks: ["Biological degradation", "Mixing with victim's own DNA", "Delayed collection reducing yield"]
        }
      },
      {
        id: "stool-samples",
        title: "Stool / Feces Samples",
        description: "Collection of wet stool or stool swabs.",
        videoUrl: "https://www.youtube.com/embed/placeholder_stool",
        protocols: {
          collection: ["Collect liquid or wet stool in sterile containers", "Use swabs for thin smears on surfaces", "Minimum 10-20g needed"],
          preservation: ["Freeze or refrigerate immediately", "Double-bag to contain odors/pathogens"],
          risks: ["Extremely high bacterial count", "Enzymatic breakdown of evidence", "Infectious disease risk"]
        }
      },
      {
        id: "sputum-phlegm",
        title: "Sputum / Phlegm Samples",
        description: "Analysis of mucous secretions for DNA or medical forensics.",
        videoUrl: "https://www.youtube.com/embed/placeholder_sputum",
        protocols: {
          collection: ["Collect in sterile specimen jars", "Use suction if required in medical settings", "Avoid contamination from saliva if possible"],
          preservation: ["Refrigerate immediately", "Limit transport time"],
          risks: ["Low DNA concentration", "Secondary bacterial infection", "Drying out"]
        }
      },
      {
        id: "misc-fluids",
        title: "Other Body Fluids",
        description: "Handling breast milk, sweat, and other minor body fluids.",
        videoUrl: "https://www.youtube.com/embed/placeholder_misc",
        protocols: {
          collection: ["Swab for sweat on touched surfaces", "Collect breast milk in sterile vials", "Use pipette for visible liquid drops"],
          preservation: ["Refrigerate immediately", "Store dry if on fabric/swabs"],
          risks: ["Rapid spoilage of milk", "High dilution in sweat", "Environmental degradation"]
        }
      }
    ]
  },
  {
    id: "impression",
    title: "Impression",
    description: "Analysis of fingerprints, footprints, and toolmarks.",
    icon: "Fingerprint",
    evidenceTypes: [
      {
        id: "fingerprint-dusting",
        title: "Fingerprint Dusting",
        description: "Developing latent prints using specialized powders.",
        videoUrl: "https://www.youtube.com/embed/placeholder3",
        protocols: {
          collection: ["Apply powder in circular motions", "Use lifting tape carefully to avoid bubbles", "Place lift on a contrasting card"],
          preservation: ["Document the location of the print before lifting", "Store cards in a protective folder", "Avoid overlapping prints on a single card"],
          risks: ["Over-powdering destroying detail", "Smudging during the lifting process", "Humidity affecting powder adhesion"]
        }
      }
    ]
  },
  {
    id: "digital",
    title: "Digital",
    description: "Recovery of data from mobile devices, computers, and cloud storage.",
    icon: "Monitor",
    evidenceTypes: [
      {
        id: "mobile-bagging",
        title: "Mobile Device Isolation",
        description: "Securing active mobile devices for digital analysis.",
        videoUrl: "https://www.youtube.com/embed/placeholder4",
        protocols: {
          collection: ["Place in a Faraday bag to block signals", "Document device state (ON/OFF)", "Recover chargers if possible"],
          preservation: ["Maintain battery power if device is ON", "Avoid biometric login attempts", "Keep in a temperature-controlled environment"],
          risks: ["Remote wipe of the device", "Automatic lockouts after time elapsed", "Signal interference before bagging"]
        }
      }
    ]
  },
  {
    id: "ballistics",
    title: "Ballistics",
    description: "Firearms, ammunition, and discharge residue analysis.",
    icon: "Target",
    evidenceTypes: [
      {
        id: "casing-recovery",
        title: "Casing Recovery",
        description: "Methods for locating and documenting fired casings.",
        videoUrl: "https://www.youtube.com/embed/placeholder5",
        protocols: {
          collection: ["Use rubber-tipped tweezers", "Record exact coordinates or marker number", "Package each casing individually"],
          preservation: ["Avoid scuffing the base or sides", "Store in padded rigid containers", "Clearly label caliber and location"],
          risks: ["Metal tool marks on soft brass", "Loss of microscopic residue", "Mixing casings from different shots"]
        }
      }
    ]
  },
  {
    id: "chemical",
    title: "Chemical",
    description: "Identifying hazardous substances, narcotics, and accelerants.",
    icon: "Beaker",
    evidenceTypes: [
      {
        id: "narcotics-field-test",
        title: "Narcotics Field Testing",
        description: "Preliminary identification of unknown substances using colorimetric kits.",
        videoUrl: "https://www.youtube.com/embed/placeholder6",
        protocols: {
          collection: ["Use clean spatula for sampling", "Handle with double nitrile gloves", "Seal in heat-sealable thick plastic bags"],
          preservation: ["Store in a cool, ventilated area", "Maintain hazardous material logs", "Check for package puncture risks"],
          risks: ["Accidental inhalation or exposure", "Cross-contamination of testing reagents", "Light-sensitivity of color indicators"]
        }
      }
    ]
  },
  {
    id: "trace",
    title: "Trace",
    description: "Microscopic evidence such as glass, paint, and fibers.",
    icon: "Search",
    evidenceTypes: [
      {
        id: "fiber-lifting",
        title: "Fiber Tape Lifting",
        description: "Standard method for recovering microscopic fibers from textiles.",
        videoUrl: "https://www.youtube.com/embed/placeholder7",
        protocols: {
          collection: ["Apply clear adhesive tape to the target area", "Apply even pressure without rubbing", "Place tape on a clear acetate sheet"],
          preservation: ["Keep acetate sheets flat and vertical", "Protect from extreme heat/melting", "Label the exact original position"],
          risks: ["Adhesion loss over time", "Overlapping fibers making analysis difficult", "Contamination from own clothing"]
        }
      }
    ]
  },
  {
    id: "fire-explosives",
    title: "Fire & Explosives",
    description: "Arson investigation and explosive remnants analysis.",
    icon: "Flame",
    evidenceTypes: [
      {
        id: "accelerant-swabbing",
        title: "Accelerant Recovery",
        description: "Collecting volatile liquid remnants from charred surfaces.",
        videoUrl: "https://www.youtube.com/embed/placeholder8",
        protocols: {
          collection: ["Use airtight metal cans for samples", "Leave 25% headspace for air analysis", "Seal with friction-fit lids immediately"],
          preservation: ["Refrigerate to prevent evaporation", "Transport in spark-proof containers", "Handle away from ignition sources"],
          risks: ["Vapor leakage through plastic bags", "Loss of volatile compounds", "Fires during transportation"]
        }
      }
    ]
  },
  {
    id: "documents",
    title: "Documents",
    description: "Analysis of handwriting, ink, and forged paper documents.",
    icon: "FileText",
    evidenceTypes: [
      {
        id: "indented-writing",
        title: "Indented Writing Recovery",
        description: "Using ESDA to recover impressions left on pages below.",
        videoUrl: "https://www.youtube.com/embed/placeholder9",
        protocols: {
          collection: ["Do not write on or fold the document", "Handle only with tweezers at edges", "Store flat between acid-free cardboard"],
          preservation: ["Avoid high humidity and dampness", "Protect from strong light/fading", "Maintain strict chain of custody"],
          risks: ["Obliteration of indentations by handling", "Physical damage to paper fibers", "Ink migration between pages"]
        }
      }
    ]
  },
  {
    id: "human-id",
    title: "Human Identification",
    description: "Skeletal analysis, odontometry, and facial reconstruction.",
    icon: "User",
    evidenceTypes: [
      {
        id: "skeletal-mapping",
        title: "Skeletal Mapping",
        description: "Documenting the anatomical position of remains for identification.",
        videoUrl: "https://www.youtube.com/embed/placeholder10",
        protocols: {
          collection: ["Establish a site datum point", "Document all remains in situ before movement", "Retrieve associated artifacts (jewelry, clothing)"],
          preservation: ["Store in breathable paper or cloth bags", "Keep in stable, dry environments", "Maintain anatomical orientation logs"],
          risks: ["Loss of spatial context during retrieval", "Damage to fragile skeletal structures", "Inadvertent mixing of individuals"]
        }
      }
    ]
  }
];
