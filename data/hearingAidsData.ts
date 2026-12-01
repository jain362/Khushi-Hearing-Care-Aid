export interface HearingAidItem {
  id: string;
  name: string;
  category: "Type" | "Model";
  features: string[];
  benefits: string[];
  howItWorks?: string;
  howToUse?: string;
  description: string;
}

export const hearingAidTypes: HearingAidItem[] = [
  {
    id: "bte",
    name: "BTE Hearing Aids",
    category: "Type",
    description: "Behind-The-Ear (BTE) hearing aids are robust and versatile devices suitable for almost all types of hearing loss, from mild to profound. They sit comfortably behind the ear and transmit sound into the ear canal via a tube, making them easy to handle and clean.",
    features: [
      "Components: Consists of a sturdy plastic case worn behind the ear that houses the microphone, amplifier, and speaker.",
      "Customizable Earpieces: Connects to the ear canal via a clear plastic tube and a custom-made earmold or a comfortable silicone dome.",
      "Advanced Tech: Frequently equipped with modern features like Bluetooth connectivity, advanced noise reduction, and directional microphones.",
      "Battery Power: Typically utilizes larger batteries (size 13 or 675) which provide a longer battery life compared to smaller models.",
      "Telecoil Integration: Often includes a telecoil feature that allows you to connect directly to induction loop systems in public places."
    ],
    benefits: [
      "Versatile Solution: Can effectively treat a wide range of hearing loss levels, making them a safe choice for many.",
      "Durability: Their robust design makes them more resistant to moisture and earwax, and they are easier to clean and maintain.",
      "High Power: Capable of providing high amplification, which is essential for individuals with severe to profound hearing loss.",
      "Wearing Comfort: By sitting behind the ear rather than plugging the canal tightly, they can reduce the 'occlusion effect' (feeling plugged up).",
      "Easy Handling: The larger size of the device and its specific controls make it much easier to handle for those with dexterity issues."
    ],
    howItWorks: "The hearing aid's microphone, located behind the ear, picks up sound from your environment. This sound is then amplified by the processor and sent through a clear tube to the earpiece, which delivers the louder, clearer sound directly into your ear canal.",
    howToUse: "Place the main body of the hearing aid behind your ear so it rests comfortably. Carefully insert the earmold or dome attached to the tube into your ear canal until it fits snugly. Switch the device on and use the volume control to adjust sound levels to your preference."
  },
  {
    id: "cic",
    name: "CIC Hearing Aids",
    category: "Type",
    description: "Completely-in-Canal (CIC) hearing aids are custom-made to fit deep inside your ear canal, making them almost invisible to others. They are an excellent choice for individuals with mild to moderate hearing loss who prioritize a discreet cosmetic appearance.",
    features: [
      "Invisible Design: Custom-molded to fit deeply within the ear canal, rendering the device virtually unnoticeable.",
      "Custom-Made Shell: The outer shell is created from a precise impression of your ear canal for a perfect, personalized fit.",
      "Digital Processing: Despite their tiny size, they house a powerful digital chip for advanced sound processing.",
      "Wind Noise Reduction: Their placement deep inside the ear naturally protects the microphone from wind noise.",
      "Removal String: Usually equipped with a small, transparent removal filament to help you easily take them out."
    ],
    benefits: [
      "Highly Discreet: They are one of the most cosmetically appealing options as they are hidden from view.",
      "Natural Sound Quality: By sitting deep in the canal, they utilize the ear's natural funnel (pinna) to collect sound, preserving natural directionality.",
      "Comfortable Fit: Being custom-made for your specific ear anatomy ensures a secure and comfortable fit for all-day wear.",
      "Phone Friendly: Their position allows you to use telephones and headsets normally without feedback or bumping the device.",
      "Less Occlusion: A proper deep fit can reduce the 'hollow' voice effect, making your own voice sound more natural."
    ],
    howItWorks: "The device captures sound right at the opening of the ear canal, processes and amplifies it instantly, and delivers it just a few millimeters to your eardrum. This efficiency often requires less amplification power.",
    howToUse: "Hold the device by the removal filament or the outer shell. Gently insert it into your ear canal, rotating slightly if necessary, until it sits deep and comfortable. To remove, simply pull gently on the removal string."
  },
  {
    id: "itc",
    name: "ITC Hearing Aids",
    category: "Type",
    description: "In-The-Canal (ITC) hearing aids are custom-built to sit in the lower portion of the outer ear bowl. They offer a great balance between cosmetic appeal and functionality, being slightly larger than CICs to accommodate more features and battery life.",
    features: [
      "Discreet Functionality: Small enough to be discreet but large enough to include user controls like volume wheels or program buttons.",
      "Directional Microphones: often feature dual microphones to better focus on speech in noisy environments like restaurants.",
      "Wireless Connectivity: Many models support Bluetooth streaming for phone calls and music directly from your smartphone.",
      "Custom Fit: Like CICs, these are molded to the unique shape of your ear for security and comfort.",
      "Dual Microphones: The additional space allows for two microphones, significantly improving speech clarity in noise."
    ],
    benefits: [
      "Balanced Choice: Offers a perfect middle ground between invisibility and the availability of advanced user controls.",
      "Natural Sound Pickup: The microphone placement within the ear captures sound in a way that mimics natural hearing.",
      "Stable Fit: Sits securely within the ear canal and bowl, making it suitable for active daily use.",
      "Better Battery Life: Their slightly larger size allows for bigger batteries than CICs, resulting in longer usage time.",
      "Wind Noise Resistance: Being tucked inside the ear offers good protection against wind noise disturbances."
    ],
    howItWorks: "The hearing aid sits in the ear bowl, collecting sound and amplifying it directly into the canal. The dual microphones work together to distinguish speech from background noise before amplification.",
    howToUse: "Insert the hearing aid into your ear canal and press it flush against the bowl of your ear. Use the onboard roller or button, or a remote control, to adjust the volume and settings throughout the day."
  },
  {
    id: "iic",
    name: "IIC Hearing Aids",
    category: "Type",
    description: "Invisible-in-Canal (IIC) hearing aids are the smallest custom hearing aids available. They sit past the second bend of the ear canal, making them completely undetectable to others, offering the ultimate in discreet hearing correction.",
    features: [
      "Micro-Sized Design: The absolute smallest custom hearing aid style, designed for maximum invisibility.",
      "Deep Canal Placement: Sits very deep in the bony portion of the ear canal, just millimeters from the eardrum.",
      "Automatic Processing: Due to size, they typically rely on advanced automatic environment detection rather than manual buttons.",
      "Custom 3D Shell: 3D printed from a deep impression of your ear for a precise and secure fit.",
      "Sound Preservation: Keeps the outer ear completely open to capture sound naturally."
    ],
    benefits: [
      "Truly Invisible: Completely hidden from sight; no one will know you are wearing a hearing aid.",
      "Natural Localization: Excellently preserves your ability to tell where sounds are coming from (front, back, side).",
      "Reduced Occlusion: The deep fit reduces the vibration of your own voice, making it sound natural rather than hollow.",
      "Active Lifestyle Ready: The extremely secure fit makes them ideal for sports and active movement.",
      "Wind Noise Immunity: Being so deep inside reduces wind noise to nearly zero."
    ],
    howItWorks: "Placed very close to the eardrum, the IIC requires very little amplification to provide clear sound because there is very little air volume to move. It uses the ear's natural anatomy to maximum effect.",
    howToUse: "These require good dexterity. Carefully insert the device deep into the canal until it 'locks' in place past the second bend. Use the tiny removal filament to gently pull it out when needed."
  },
  {
    id: "ric",
    name: "RIC Hearing Aids",
    category: "Type",
    description: "Receiver-in-Canal (RIC) hearing aids are currently the most popular style. They place the speaker (receiver) directly inside the ear canal while the processor sits behind the ear, connected by an ultra-thin, barely visible wire.",
    features: [
      "Separated Components: The main processor sits behind the ear, while the speaker sits inside the ear canal.",
      "Thin Connecting Wire: Connected by a discreet, transparent wire that is cosmetically very subtle.",
      "Open Fit Options: Often uses open domes that allow natural airflow and low-frequency sounds to enter naturally.",
      "Rechargeable Tech: Most modern RICs come with built-in lithium-ion rechargeable batteries.",
      "Bluetooth Standard: High-quality Bluetooth streaming is a standard feature in almost all current RIC models."
    ],
    benefits: [
      "Natural Sound Quality: Delivers sound directly to the eardrum with less distortion and clearer high frequencies.",
      "Physical Comfort: The open fit reduces the 'plugged up' feeling, making your own voice sound natural.",
      "Discreet Profile: The behind-the-ear unit is often smaller than traditional BTEs, and the wire is nearly invisible.",
      "Versatile Power: The receiver can be changed to higher power levels if your hearing loss changes over time.",
      "Reduced Feedback: Separating the microphone and speaker significantly reduces the chance of whistling."
    ],
    howItWorks: "The body behind the ear processes sound and sends electrical signals down the wire to the speaker (receiver) inside your ear. This speaker then produces the sound right at the eardrum.",
    howToUse: "Place the hearing aid body behind your ear. Drape the thin wire over the top of your ear and gently insert the receiver dome into your ear canal. It should feel lightweight and barely noticeable."
  },
  {
    id: "rechargeable",
    name: "Rechargeable Hearing Aids",
    category: "Type",
    description: "Rechargeable hearing aids feature built-in lithium-ion batteries, eliminating the need for tiny disposable batteries. They are designed for convenience, allowing you to charge them just like you would a smartphone.",
    features: [
      "Lithium-Ion Batteries: Integrated batteries that are safe, long-lasting, and reliable.",
      "Portable Charging Cases: Comes with stylish cases that often hold extra charges for travel convenience.",
      "Quick Charge Feature: Many models offer a 'quick charge' that gives several hours of use from just 30 minutes of charging.",
      "Sealed Housing: Lacking a battery door means the housing is better sealed against moisture and dust.",
      "Premium Availability: Available in most modern styles, including RIC, BTE, and some custom models."
    ],
    benefits: [
      "Ultimate Convenience: Never worry about buying, carrying, or changing tiny batteries again.",
      "Eco-Friendly: Significantly reduces environmental waste compared to disposable batteries.",
      "Reliable All-Day Power: Provides consistent power output for a full day of hearing and streaming.",
      "Dexterity Friendly: Perfect for those who struggle with handling small objects or peel-off tabs.",
      "Cost Saving: Eliminates the recurring annual cost of purchasing disposable batteries."
    ],
    howItWorks: "The device is powered by an internal battery. When you place it in the charger, it draws power inductively or via contacts to recharge for the next day's use.",
    howToUse: "Simply place your hearing aids in their charging station when you go to sleep. Check the indicator lights to ensure they are charging. In the morning, put them on and go."
  },
  {
    id: "analog",
    name: "Analog Hearing Aids",
    category: "Type",
    description: "Analog hearing aids are traditional amplification devices that make continuous sound waves louder. They are a simple, cost-effective solution for those who prefer the raw, unprocessed sound quality of older technology.",
    features: [
      "Linear Amplification: Increases the volume of all sounds (speech and noise) equally.",
      "Manual Controls: typically feature simple volume wheels and program switches for user adjustment.",
      "Basic Construction: Contains basic components—microphone, amplifier, and speaker—without digital chips.",
      "No Digital Processing: Does not convert sound to binary, preserving the original analog waveform.",
      "Durability: Fewer complex electronic components can sometimes mean greater long-term durability."
    ],
    benefits: [
      "Affordable: A very cost-effective option for basic hearing amplification needs.",
      "Simplicity: Easy to understand and operate without needing a smartphone or complex setup.",
      "Raw Sound Profile: Some long-time users prefer this 'unprocessed' sound over digital signals.",
      "High Power Output: Can provide very high levels of gain for severe hearing loss.",
      "Battery Efficiency: Simple circuitry consumes very little power, extending battery life."
    ],
    howItWorks: "They work like a microphone connected to a speaker. They pick up sound waves, make them larger (amplify) continuously, and deliver them to the ear without digital filtering.",
    howToUse: "Turn the device on. Use the manual volume dial to find a comfortable listening level. Adjust as needed if the environment becomes too loud or quiet."
  },
  {
    id: "wireless",
    name: "Wireless Hearing Aids",
    category: "Type",
    description: "Wireless hearing aids utilize technology similar to that in smartphones to connect to external devices. They can communicate with each other binaurally and stream audio from sources like TVs and remote microphones.",
    features: [
      "Wireless Protocol: Uses Bluetooth or 2.4GHz radio frequencies for robust connections.",
      "Streamer Compatibility: Works with accessories like TV streamers and remote microphones for better hearing.",
      "App Control: Allows you to adjust volume and settings discreetly via a smartphone app.",
      "Binaural Synchronization: The left and right aids talk to each other to adjust settings simultaneously.",
      "Hands-Free Capability: Enables hands-free phone calls on supported devices."
    ],
    benefits: [
      "Enhanced Connectivity: Stream TV, music, and phone calls directly to your hearing aids.",
      "Convenience: Adjust your hearing aid settings without having to touch the devices themselves.",
      "Hearing in Noise: Use remote microphones to bring a speaker's voice directly to your ears in a crowd.",
      "Stereo Sound Experience: Provides a balanced, rich sound experience similar to high-end headphones.",
      "Discreet Management: Adjusting your hearing aid looks just like checking a text message."
    ],
    howItWorks: "They contain a tiny radio transmitter/receiver that sends data packets between the two hearing aids and external devices, enabling synchronized audio and control.",
    howToUse: "Pair the hearing aids with your smartphone or accessory once. Afterwards, they will connect automatically whenever the device is in range and turned on."
  },
  {
    id: "bluetooth",
    name: "Bluetooth Hearing Aids",
    category: "Type",
    description: "Bluetooth hearing aids are a sub-category of wireless aids that connect directly to smartphones (iOS and Android) without an intermediate streamer. They transform your hearing aids into wireless headsets for calls and media.",
    features: [
      "Direct Streaming: Connects directly to iPhone (MFi) and Android (ASHA) for high-quality audio.",
      "Bluetooth Low Energy (LE): Designed to maintain a connection without draining your battery quickly.",
      "Hands-Free Calling: Tap your hearing aid to answer calls and talk hands-free (on supported models).",
      "App Integration: Offers extensive customization options, including equalizers and sound focus.",
      "Find My Hearing Aid: Use the Bluetooth signal to locate your hearing aids if you misplace them."
    ],
    benefits: [
      "Seamless Audio: Phone calls sound clear and direct, right in your ears.",
      "Music Enjoyment: Experience music and videos with the fidelity of wireless earbuds.",
      "Video Calls: vastly improved clarity for Zoom, FaceTime, and video chats.",
      "Personalization: Create custom sound profiles for your favorite places via the app.",
      "Future Proof: Many newer models are ready for Auracast broadcast audio in public spaces."
    ],
    howItWorks: "They use the Bluetooth radio standard to pair with your phone's operating system, allowing the phone to route audio output directly to the hearing aids.",
    howToUse: "Go to your phone's Bluetooth or Accessibility settings to pair your devices. Once paired, audio will automatically route to your hearing aids."
  },
  {
    id: "mic",
    name: "Micro-In-Canal Hearing Aids",
    category: "Type",
    description: "Micro-In-Canal (MIC) hearing aids are a specific style that sits deep in the canal but is slightly larger than a CIC. This offers a balance, providing a discreet fit while potentially accommodating features that don't fit in smaller devices.",
    features: [
      "Small Profile: Very discreet, sitting largely within the shadow of the ear canal.",
      "Directionality: Often large enough to house directional microphones for better noise management.",
      "Custom Shell: Hand-crafted to fit your specific ear canal anatomy.",
      "Natural Acoustics: takes advantage of the ear's natural shape to collect sound.",
      "Controls: May include a small push button for program changes."
    ],
    benefits: [
      "Discreet: Difficult to spot unless someone is looking directly into your ear.",
      "Ease of Insertion: slightly easier to handle and insert than the tiniest CIC models.",
      "Functionality: Can often support more advanced processing features than IIC/CIC styles.",
      "Good Seal: Custom fit provides a great acoustic seal, preventing feedback.",
      "Comfort: Designed specifically for your ear for all-day wearing comfort."
    ],
    howItWorks: "It sits in the ear canal, capturing sound that has been naturally collected by the outer ear, processing it, and delivering it to the eardrum.",
    howToUse: "Hold the device by the faceplate. Gently guide it into your ear canal and rotate it slightly backwards to lock it into its custom-fit position."
  },
  {
    id: "pocket",
    name: "Pocket Hearing Aids",
    category: "Type",
    description: "Pocket hearing aids consist of a body-worn processing unit connected by a cord to an earpiece. While traditional, they are powerful, durable, and offer large controls that are easy to use for those with dexterity issues.",
    features: [
      "Separate Body Unit: The processor is housed in a box that fits in a pocket or clips to a belt.",
      "Corded Earpiece: A wire connects the body unit to the receiver button in your ear.",
      "Large Controls: Features large volume wheels and switches that are very easy to see and use.",
      "Standard Batteries: Often runs on widely available AA or AAA batteries.",
      "High Power Output: Capable of producing very high gain without feedback issues."
    ],
    benefits: [
      "Super Power: Excellent for profound hearing loss where BTEs might feedback.",
      "No Feedback: The large distance between the microphone (on body) and speaker (in ear) eliminates whistling.",
      "Dexterity Friendly: The easiest hearing aid to handle and adjust for those with shaky hands or poor vision.",
      "Rugged: sturdy casing acts can withstand drops and rough handling better than delicate ear-level aids.",
      "Cost: Typically the most affordable option for powerful amplification."
    ],
    howItWorks: "The box in your pocket picks up sound, amplifies it significantly, and sends the signal up the cord to the receiver which plays the sound in your ear.",
    howToUse: "Place the unit in your shirt pocket or clip it to your clothes. Insert the earpiece into your ear. Use the large dials on the unit to adjust the volume."
  }
];

export const hearingAidModels: HearingAidItem[] = [
  {
    id: "signia-bte-fast-p",
    name: "Signia BTE Fast P",
    category: "Model",
    description: "The Signia BTE Fast P is a robust, high-performance digital hearing aid designed for individuals with moderate to severe hearing loss. It combines simplicity with advanced sound processing to ensure clear communication in daily life.",
    features: [
      "Rocker Switch: An intuitive rocker switch allows for quick and easy volume or program adjustments.",
      "Feedback Cancellation: Advanced technology eliminates annoying whistling sounds before you even hear them.",
      "Moisture Resistant: Built with a rugged housing that resists sweat, dust, and moisture for reliable daily use.",
      "3 Listening Programs: Pre-configured settings to help you hear better in different environments (e.g., quiet, noise).",
      "Standard Power: Uses a widely available Size 13 battery for a good balance of size and life."
    ],
    benefits: [
      "User Friendly: Simple enough for seniors or first-time users to operate confidently.",
      "Clear Sound: Provides sharp digital sound quality that makes speech easier to understand.",
      "Durable: Designed to withstand the rigors of everyday activities.",
      "Affordable: Offers premium Signia quality at an accessible price point."
    ],
    howItWorks: "It captures sound, processes it digitally to emphasize speech and reduce noise, and delivers it into the ear via a tube and mold.",
    howToUse: "Place the device behind your ear. Use the rocker switch to tap up for volume/program changes. Ensure the mold is seated correctly in the ear."
  },
  {
    id: "signia-bte-fun-p",
    name: "Signia BTE Fun P",
    category: "Model",
    description: "The Signia BTE Fun P is a simplified, high-power hearing solution for those with profound hearing loss. It focuses on providing essential amplification and ease of use without complex features.",
    features: [
      "High Power Output: Delivers the significant volume boost needed for severe-to-profound hearing loss.",
      "Ergonomic Sound Hook: Designed for comfort and secure retention behind the ear.",
      "4 Digital Channels: Basic digital processing divides sound into bands for comfortable amplification.",
      "Noise Management: Basic noise reduction helps make loud environments more comfortable.",
      "Size 13 Battery: Powers the device efficiently for days of usage."
    ],
    benefits: [
      "Powerful Support: ideal for those who need maximum volume to hear speech.",
      "Physical Comfort: The ergonomic shape sits comfortably even during long wearing periods.",
      "Speech Understanding: improved clarity compared to analog high-power aids.",
      "Reliability: A workhorse device known for its consistent performance."
    ],
    howItWorks: "It takes in sound and applies high gain (volume) across relevant frequencies to make speech audible for those with deep hearing loss.",
    howToUse: "Fit the hook over your ear and insert the mold. Adjust the volume using the simple rocker switch until comfortable."
  },
  {
    id: "signia-bte-fast-sp",
    name: "Signia BTE Fast SP",
    category: "Model",
    description: "The 'Super Power' version of the Fast series, this model is engineered for severe to profound hearing loss, offering maximum gain in a reliable BTE package.",
    features: [
      "Super Power Gain: Provides higher amplification levels than the Fast P model.",
      "Feedback Cancellation: Critical for high-power aids to prevent squealing at high volumes.",
      "Omnidirectional Mic: Captures sound from all around you, maintaining environmental awareness.",
      "Size 675 Battery: Uses a large, long-lasting battery to support high power demands.",
      "Manual Controls: simple onboard controls for volume."
    ],
    benefits: [
      "Maximum Volume: capable of making sounds audible for profound hearing losses.",
      "Less Battery Changing: The large 675 battery lasts a long time even with high output.",
      "Simple Handling: Easy to hold, adjust, and maintain.",
      "Whistle-Free: You can turn it up without worrying about feedback loops."
    ],
    howItWorks: "Designed to output very high decibel levels safely, ensuring users with profound loss can detect speech sounds.",
    howToUse: "Standard BTE fitting. Ensure a tight earmold seal to prevent feedback at high volumes."
  },
  {
    id: "signia-digital-8-channel",
    name: "Signia Digital 8 Channel",
    category: "Model",
    description: "A solid mid-range digital hearing aid that uses 8 processing channels to finely tune sound to your hearing loss, offering better resolution and clarity than basic models.",
    features: [
      "8 Processing Channels: Splits sound into 8 frequency bands for more precise adjustment to your audiogram.",
      "Basic Noise Reduction: Dampens steady background noises like fans or traffic.",
      "Speech Enhancement: Algorithms work to sharpen speech frequencies for better understanding.",
      "Targeted Amplification: boosts only the specific frequencies you have trouble hearing.",
      "App Compatibility: May support basic app control depending on the specific model generation."
    ],
    benefits: [
      "Refined Sound: Sound is smoother and more natural compared to fewer-channel aids.",
      "Clearer Speech: Helps you distinguish words better in noisy backgrounds.",
      "Customizable: Your audiologist can tune it more precisely to your needs.",
      "Natural Listening: reduces the harshness of loud sounds."
    ],
    howItWorks: "The digital processor analyzes sound in 8 separate 'lanes', adjusting volume in each lane independently to match your hearing needs.",
    howToUse: "Requires professional programming. Once set, it works automatically. Put it on and go."
  },
  {
    id: "signia-bte-prompt-p",
    name: "Signia BTE Prompt P",
    category: "Model",
    description: "The Prompt P stands out with its TwinMic system, offering directional hearing that helps you focus on conversation in front of you while suppressing noise from behind.",
    features: [
      "TwinMic System: Dual microphones create a directional beam to focus on speech.",
      "Feedback Cancellation: State-of-the-art cancellation prevents embarrassment from whistling.",
      "Telecoil Enabled: switch to 'T' mode to hear clearly on phones or in looped venues.",
      "Size 13 Battery: Standard power source.",
      "IP67 Rated: Resistant to dust and moisture ingress."
    ],
    benefits: [
      "Better in Noise: Directionality significantly improves understanding in restaurants/crowds.",
      "Phone Compatibility: Telecoil makes landline phone usage much clearer.",
      "Whistle-Free: High stability sound without feedback.",
      "Rugged: Capable of handling active, sweaty days."
    ],
    howItWorks: "By comparing the timing of sound hitting two microphones, it can 'zoom in' on sounds coming from the front.",
    howToUse: "Use the rocker switch to change programs. One program might be for quiet, another specifically for noisy places."
  },
  {
    id: "signia-bte-prompt-sp",
    name: "Signia BTE Prompt SP",
    category: "Model",
    description: "The Prompt SP brings the advanced directional capabilities of the Prompt series to the Super Power category, offering clarity and power for severe hearing needs.",
    features: [
      "High Gain Output: Powerful amplification for severe-to-profound loss.",
      "Directional Microphones: Rare in basic super power aids, helping with noise.",
      "Size 675 Battery: Longest lasting battery size.",
      "Robust Housing: thick casing for durability.",
      "Telecoil: enhanced connectivity options."
    ],
    benefits: [
      "Power Meets Clarity: You get the volume you need plus noise management.",
      "Focus in Noise: Helps you hear the person across the table, not the room noise.",
      "Long Battery Life: Change batteries less often.",
      "Durable: Built to last for years."
    ],
    howItWorks: "Combines high-output amplifiers with directional microphone processing logic.",
    howToUse: "Standard BTE application. Use program button to switch between directional and omni modes."
  },
  {
    id: "signia-cic-prompt-custom",
    name: "Signia CIC Prompt Custom",
    category: "Model",
    description: "This is a custom-made version of the Prompt technology, built into a tiny shell that fits completely inside your ear canal for a discreet hearing solution.",
    features: [
      "Custom Shell: Manufactured from a 3D scan or sensation of your ear for a perfect fit.",
      "Vented Option: Can be vented to relieve pressure and increase comfort.",
      "Size 10 Battery: Small battery for a small device.",
      "Completely in Canal: Almost invisible when worn.",
      "Basic Digital Noise Reduction: Helps smooth out background noise."
    ],
    benefits: [
      "Very Discreet: Hard for others to see you are wearing it.",
      "Personalized Comfort: Fits your ear like a puzzle piece.",
      "Natural Acoustics: Uses your outer ear to guide sound into the microphone.",
      "Phone Friendly: Great for using phones without feedback."
    ],
    howItWorks: "Captures sound at the ear canal entrance and amplifies it directly into the ear.",
    howToUse: "Insert deep into the canal. It should 'snap' gently into place. Use the removal line to extract."
  },
  {
    id: "signia-digital-12-channel",
    name: "Signia Digital 12 Channel",
    category: "Model",
    description: "Moving into higher fidelity, this model uses 12 channels to provide a rich, high-resolution soundscape. It captures nuances in music and speech that lower-end models might miss.",
    features: [
      "12 Channels: High-resolution sound processing.",
      "Adaptive Noise Reduction: Continuously adjusts to changing noise levels.",
      "Automatic Situational Detection: Identifies if you are in speech, noise, or music.",
      "Frequency Compression: Shifts high-pitched sounds you can't hear into a range where you can.",
      "Feedback Block: Immediate suppression of squeals."
    ],
    benefits: [
      "Rich Detail: Hear birds, music, and whispers with more clarity.",
      "Seamless: Changes settings automatically as you move from quiet to noisy rooms.",
      "High Frequency Hearing: Restores access to sounds like 's' and 'th'.",
      "Smooth Quality: Less robotic/artificial sound artifacting."
    ],
    howItWorks: "Scans the environment regarding noise and speech 1000s of times a second and adjusts 12 frequency bands instantly.",
    howToUse: "Designed for 'set and forget' use. It adapts to you automatically."
  },
  {
    id: "signia-bte-intuis-4-0-p-sp",
    name: "Signia BTE INTUIS 4.0 P/SP",
    category: "Model",
    description: "The Intuis 4 series represents a leap forward, bringing modern connectivity and the latest chip platform to the essential category. It connects via Bluetooth to an app for remote control.",
    features: [
      "Bluetooth Connectivity: Control via Signia App on your phone.",
      "Directional Microphones: Enhanced focus on speech.",
      "Feedback Cancellation: Best-in-class stability.",
      "12 Channels: Precise sound shaping.",
      "TeleCare Ready: Your audiologist can adjust it remotely over the internet."
    ],
    benefits: [
      "Modern Control: Use your phone as a remote.",
      "Remote Support: Get adjustments without visiting the clinic.",
      "Reliable: Built on a proven, modern chipset.",
      "Clearer Speech: Excellent distinction of speech in noise."
    ],
    howItWorks: "Uses the latest Signia chip for faster processing and cleaner sound, plus Bluetooth Low Energy for app control.",
    howToUse: "Pair with the Signia App. Use the app to adjust volume, treble, and bass."
  },
  {
    id: "signia-digital-16-channel",
    name: "Signia Digital 16 Channel",
    category: "Model",
    description: "A premium digital hearing aid with 16 channels, offering audiophile-grade sound quality. It handles complex listening environments like busy parties or windy outdoors with ease.",
    features: [
      "16 Channels: Very high frequency resolution.",
      "Advanced Speech Focus: Aggressively targets speech signals in noise.",
      "Wind Noise Reduction: Detects and suppresses wind buffeting.",
      "Impulse Noise Suppression: Softens sudden loud dangs like slamming doors.",
      "Data Logging: Remembers your usage environments for the audiologist."
    ],
    benefits: [
      "Crystal Clear: Exceptional clarity and naturalness of sound.",
      "Outdoor Comfort: wind doesn't blow out your hearing.",
      "Listening Comfort: Sudden noises aren't painful.",
      "Personalized: The device learns your preferred volume settings."
    ],
    howItWorks: "Detailed analysis of the soundscape allows it to separate speech from noise with high precision.",
    howToUse: "Fully automatic. Just wear it and enjoy natural hearing."
  },
  {
    id: "signia-bte-intuis-4-1-p-sp",
    name: "Signia BTE INTUIS 4.1 P/SP",
    category: "Model",
    description: "An upgrade to the 4.0, the 4.1 P/SP offers even better resolution and connectivity options, including direct streaming of audio from Android and iOS devices via an accessory.",
    features: [
      "16 Channels: Enhanced processing power.",
      "Streaming Capable: Works with StreamLine Mic/TV for direct audio.",
      "IP68 Rated: Water and dust resistant.",
      "Tinnitus Function: Built-in notch therapy for ringing ears.",
      "Rocker Switch: easy manual override."
    ],
    benefits: [
      "Fine-Tuned Hearing: Exceptional match to your hearing loss.",
      "Tinnitus Relief: Can actively help manage ringing in your ears.",
      "Durable: Survives sweat and rain.",
      "Connected: TV and Phone audio can stream directly to your ears."
    ],
    howItWorks: "Advanced digital engine with wireless radio for streaming data and audio.",
    howToUse: "Daily wear BTE. Use the app or accessories to stream media."
  },
  {
    id: "signia-cic-insio-1px-custom",
    name: "Signia CIC Insio 1Px Custom",
    category: "Model",
    description: "Built on the Primax platform, this custom CIC focuses on reducing listening effort. It's designed to make hearing easy and natural, so you aren't tired at the end of the day.",
    features: [
      "Primax Star Platform: Proven technology for ease of listening.",
      "SpeechMaster: Highlights the dominant speaker in the room.",
      "e2e Wireless: Left and right aids talk to each other.",
      "Remote Control Capable: Works with miniPocket remote.",
      "Ventilation: Custom vent size for comfort."
    ],
    benefits: [
      "Less Fatigue: You don't have to strain to hear.",
      "Balanced Hearing: Changes volume in one ear, changes the other.",
      "Discreet Control: Use a keychain remote.",
      "Comfort: Physically and acoustically comfortable."
    ],
    howItWorks: "SpeechMaster continuously monitors what you are trying to hear and suppresses everything else.",
    howToUse: "Custom fit insertion. No buttons on device; use remote or fully automatic mode."
  },
  {
    id: "signia-ric-16-channel",
    name: "Signia RIC 16-Channel",
    category: "Model",
    description: "A highly capable 16-channel Receiver-in-Canal device. It combines the cosmetic appeal of the RIC style with high-end processing power for demanding users.",
    features: [
      "Receiver-in-Canal: Discrete and clear.",
      "16 Channels: Premium sound resolution.",
      "Small Housing: Hides easily behind the ear.",
      "Directional Mics: Focuses on what matters.",
      "Open Fit Domes: Natural own-voice quality."
    ],
    benefits: [
      "Natural Sound: Clear, undistorted, open feeling.",
      "Cosmetic Appeal: Very hard to see.",
      "No Plugged Feeling: Air reaches your ear canal.",
      "High Clarity: Great for complex listening situations."
    ],
    howItWorks: "Processes sound behind the ear and delivers it directly to the eardrum via the receiver wire.",
    howToUse: "Standard RIC insertion. Ensure the dome is comfortable in the canal."
  },
  {
    id: "signia-ric-pure-1px",
    name: "Signia RIC Pure 1Px",
    category: "Model",
    description: "The Pure 1Px puts Primax technology into a tiny RIC body. It is sleek, elegant, and packed with features to make hearing effortless in any situation.",
    features: [
      "Primax Technology: Reduces listening effort.",
      "Size 312 Battery: 5-7 days of battery life.",
      "IP67 Rated: Dust and water resistant.",
      "Telecoil Optional: Connectivity to loop systems.",
      "Exchangeable Housing: Change colors to match hair or skin."
    ],
    benefits: [
      "Proven Reliability: A favorite among users for years.",
      "Small and Light: You forget you are wearing it.",
      "Noise Management: Softens harsh sounds effectively.",
      "Style: Looks modern and high-tech."
    ],
    howItWorks: "Primax chip prioritizes speech and reduces noise/reverberation automatically.",
    howToUse: "Insert receiver, place body behind ear. Use automatic mode for seamless hearing."
  },
  {
    id: "signia-ric-pure-1x",
    name: "Signia RIC Pure 1X",
    category: "Model",
    description: "The Pure 1X introduces the Xperience platform with acoustic motion sensors. It knows if you are walking or sitting and adjusts your hearing accordingly.",
    features: [
      "Xperience Platform: The world's first acoustic-motion sensors.",
      "OVP (Own Voice Processing): Makes your own voice sound natural.",
      "Rechargeable Option: Available with Li-ion battery.",
      "Bluetooth Streaming: Direct to iOS/Android.",
      "Dynamic Soundscape: 3D environment analysis."
    ],
    benefits: [
      "Natural Own Voice: You won't sound nasal to yourself.",
      "Hear While Moving: Great for walking and talking.",
      "Stream Calls/Music: Wireless headset functionality.",
      "Convenience: Charge at night, use all day."
    ],
    howItWorks: "Sensors detect your physical movement. If walking, it opens up to hear traffic/surroundings. If sitting, it focuses on speech.",
    howToUse: "Pair with phone. Wear all day. Charge or change batteries as needed."
  },
  {
    id: "signia-ric-pure-1ax",
    name: "Signia RIC Pure 1AX",
    category: "Model",
    description: "The latest Augmented Xperience (AX) model uses two separate processors: one for speech and one for background noise, creating a stunning contrast and clarity.",
    features: [
      "Augmented Focus™: Dual-processor technology.",
      "Rechargeable: Up to 31 hours on a single charge.",
      "Android & iOS Streaming: Universal connectivity.",
      "AI Assistant Ready: Supports Signia Assistant AI.",
      "Advanced Sensors: Motion and acoustic monitoring."
    ],
    benefits: [
      "Unmatched Clarity: Speech pops out from the background.",
      "Longest Battery: Lasts longer than your day.",
      "Future-Proof: The latest and greatest tech.",
      "Connectivity: Connects to everything seamless."
    ],
    howItWorks: "It processes the sound you want to hear (speech) separately from the sound you don't (noise) and recombines them for perfect balance.",
    howToUse: "Advanced automatic operation. Use the app for AI-based adjustments."
  },
  {
    id: "signia-kit-styletto-1ax-16-channel",
    name: "Signia KIT Styletto 1AX",
    category: "Model",
    description: "Styletto transforms the hearing aid into a desirable wearable. With its award-winning Slim-RIC design, it looks like a piece of high-tech jewelry, powered by the AX platform.",
    features: [
      "Slim-RIC Design: Unique, thin, fashion-forward shape.",
      "Augmented Xperience: Top-tier sound processing.",
      "Portable Charging Case: Pocket-sized charger gives 4 days of power.",
      "Wearable as Accessory: Designed to be seen.",
      "Bluetooth: Full streaming capabilities."
    ],
    benefits: [
      "Style Statement: Looks modern, not medical.",
      "Superior Sound: All the power of AX in a slim body.",
      "Charge on the Go: Perfect for travel.",
      "Confidence: Wear it with pride."
    ],
    howItWorks: "Packs the dual-processor AX chip and a unique rod-shaped lithium battery into a slim casing.",
    howToUse: "Wear like a standard RIC. Use the portable case to charge effortlessly anywhere."
  },
  {
    id: "signia-pure-charge-go-1ax-16",
    name: "Signia Pure Charge & Go 1AX",
    category: "Model",
    description: "This is the core workhorse of the modern Signia line. It offers the revolutionary split-processing of the AX platform in a reliable, rechargeable, easy-to-use package.",
    features: [
      "Li-Ion Rechargeable: Dependable all-day power.",
      "Augmented Focus: Outstanding speech-in-noise performance.",
      "Bluetooth Streaming: High-quality audio streaming.",
      "Compact Charger: Easy to use desktop charger.",
      "Rocker Switch: Onboard control."
    ],
    benefits: [
      "Worry Free: Drop in charger at night, wear all day.",
      "Superb Clarity: Reduces listening effort significantly.",
      "Connected: Your phone and hearing aids are one.",
      "Comfort: Small and ergonomic."
    ],
    howItWorks: "Standard AX processing separates speech and noise streams.",
    howToUse: "Charge nightly. Wear daily. Use app for fine tuning."
  },
  {
    id: "signia-silk-1x-16-channel",
    name: "Signia Silk 1X",
    category: "Model",
    description: "The Silk 1X is an 'instant-fit' CIC. It uses soft silicone sleeves to fit almost any ear immediately, offering the invisibility of a custom aid without the wait time for manufacturing.",
    features: [
      "Click Sleeves: Soft silicone sleeves in various sizes for instant fit.",
      "Xperience Technology: High quality sound processing.",
      "Invisible: Hides completely in the canal.",
      "Binaural OneMic Directionality: Uses wireless link to clear up noise.",
      "Phone Capable: TwinPhone feature."
    ],
    benefits: [
      "Instant Gratifcation: Walk out of the clinic with them today.",
      "No Molds Needed: Comfortable silicone fit.",
      "Invisible: No one knows you have them.",
      "Natural Pickup: Uses ear anatomy."
    ],
    howItWorks: "The click sleeve snaps onto the device and holds it securely in your ear canal.",
    howToUse: "Select correct sleeve size. Snap on. Insert device into ear. Replace sleeve if it gets worn."
  },
  {
    id: "signia-kit-active-16-channel",
    name: "Signia Active",
    category: "Model",
    description: "Signia Active is a game-changer that looks like a high-end wireless earbud but functions as a sophisticated hearing aid. It's designed for those who want to enhance their hearing without the 'stigma' of a traditional aid.",
    features: [
      "Earbud Form Factor: Looks like consumer electronics.",
      "Xperience Sound: Medical-grade hearing improvement.",
      "Qi Wireless Charging: Charge on a pad or in the case.",
      "Bluetooth Streaming: Music and calls.",
      "Instant Fit: Uses click sleeves."
    ],
    benefits: [
      "Modern Look: Looks cool, not medical.",
      "High Fidelity: Great for music lovers.",
      "Gadget Appeal: Fits right in with your tech lifestyle.",
      "Hearing Help: Real amplification for mild-moderate loss."
    ],
    howItWorks: "Sits in the ear like a music bud, but processes external sound to compensate for hearing loss.",
    howToUse: "Pop them in like wireless buds. Stream music or just hear the world better."
  }
];
