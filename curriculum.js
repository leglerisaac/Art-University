// Each weekly module includes a lesson, a practical assignment and a reflection.
// IDs are stable: append new weeks rather than reordering published modules.
const resources = {
 drawabox:["Drawabox — free drawing curriculum","https://drawabox.com/","Course"],
 proko:["Proko — drawing and anatomy","https://www.youtube.com/@ProkoTV","Video"],
 dunn:["Alphonso Dunn — pen and ink","https://www.youtube.com/@ALPHONSODUNN","Video"],
 virtual:["The Virtual Instructor","https://thevirtualinstructor.com/","Lessons"],
 moma:["MoMA — art learning","https://www.moma.org/learn/","Museum"],
 bucci:["Marco Bucci — color and light","https://www.youtube.com/@marcobucci","Video"],
 gurney:["James Gurney — painting and observation","https://www.youtube.com/@JamesGurney","Video"],
 love:["Love Life Drawing","https://www.youtube.com/@LoveLifeDrawing","Video"],
 smart:["Smarthistory — art history","https://smarthistory.org/","Course"],
 khan:["Khan Academy — art history","https://www.khanacademy.org/humanities/art-history","Course"],
 met:["The Met — collection","https://www.metmuseum.org/art/collection","Museum"],
 timeline:["The Met — Heilbrunn Timeline","https://www.metmuseum.org/toah/","Museum"],
 assignment:["The Art Assignment","https://www.youtube.com/@TheArtAssignment","Video"],
 ctrl:["Ctrl+Paint — free library","https://www.ctrlpaint.com/library","Course"],
 open:["OpenLearn — free courses","https://www.open.edu/openlearn/","Course"],
 edwards:["Drawing on the Right Side of the Brain — Betty Edwards",null,"Book"],
 dodson:["Keys to Drawing — Bert Dodson",null,"Book"],
 norling:["Perspective Made Easy — Ernest R. Norling",null,"Book"],
 color:["Color and Light — James Gurney",null,"Book"],
 mayer:["The Artist’s Handbook of Materials and Techniques — Ralph Mayer",null,"Book"],
 soan:["The Art of Watercolour — Hazel Soan",null,"Book"],
 nic:["The Natural Way to Draw — Kimon Nicolaïdes",null,"Book"],
 ink:["Pen and Ink Drawing — Alphonso Dunn",null,"Book"],
 realism:["Imaginative Realism — James Gurney",null,"Book"],
 fear:["Art & Fear — David Bayles and Ted Orland",null,"Book"]
};
const rawCourses=[
["ART 201","Advanced Drawing Fundamentals","Drawing","Intermediate","✎","#657b72","Improve observational accuracy, line, form, value, perspective and composition.","Graphite pencils, erasers, sketchbook, ruler, optional charcoal",["drawabox","proko","dunn","edwards","dodson","norling"],[
["Line quality and mark-making","Line weight and pressure communicate depth, emphasis and texture. Use lighter lines to search for structure before committing to contours.","dunn","Study mark-making and line weight demonstrations.","Fill a page with pressure variations; contour-draw three objects; make five textures with hatching, cross-hatching and stippling; draw a small still life using three line weights."],
["Shape and form","Translate silhouettes into simple volumes. Cross-contours and overlapping forms clarify orientation.","drawabox","Lesson 1: lines, ellipses and boxes.","Draw spheres, cubes, cylinders and cones; construct ten household objects from combined volumes."],
["Proportion and measurement","Compare height and width to a consistent unit. Check angles, alignments and negative spaces before details.","dodson","Find exercises about measuring and proportions.","Draw a still life using comparative measurement; check three relationships and correct inaccuracies."],
["Value and shading","Value describes relative lightness. Group values before adding details to create readable form.","proko","Find lessons on shading and value.","Create a nine-step graphite value scale and shade a cube, cylinder and sphere."],
["Light and shadow","Separate light and shadow families; identify core shadow, reflected light and cast shadow.","proko","Study light and shadow.","Draw three geometric forms under one lamp; label light, core shadow, reflected light and cast shadows."],
["Edges and texture","Hard edges attract attention, soft edges suggest transition, lost edges merge nearby values.","dunn","Study texture and hatching.","Draw five surfaces including glass, wood, fabric, metal and a natural object; vary edge treatment."],
["Perspective","Parallel lines receding in space converge toward vanishing points; eye level determines the horizon.","norling","Read the sections on one- and two-point perspective.","Draw an interior in one-point perspective and a group of buildings or boxes in two-point perspective."],
["Complex forms","Block in the overall envelope, then identify overlaps and changes of plane before details.","drawabox","Review construction exercises.","Draw a complex object with irregular and overlapping shapes, keeping construction lines visible in a study."],
["Negative space","The shapes between objects are as measurable as the objects themselves.","edwards","Find negative-space drawing exercises.","Draw a chair or plant by studying surrounding spaces; compare it to a conventional contour drawing."],
["Composition","A clear value hierarchy and deliberate placement guide the viewer through the picture.","bucci","Find composition and value grouping lessons.","Make three still-life arrangements and six thumbnails; select the strongest."],
["Extended observational study","Work from broad shapes toward specific details; periodically compare the whole drawing to the subject.","dodson","Review observational drawing exercises.","Complete a detailed drawing from life, then prepare two sketches for the final project."],
["Final observational still life","Integrate measurement, volume, perspective, value, edges and composition.","edwards","Review your notes and earlier studies.","Finish a carefully composed still life. Save your thumbnails and write a 150-word critique comparing your result with Week 1."]
]],
["ART 202","Elements and Principles of Design","Design","Intermediate","◇","#9c785d","Learn visual organization, hierarchy, composition, symbolism and communication.","Sketchbook, graphite, ink, scissors, paper, optional colored pencils",["virtual","moma","assignment","ctrl"],[
["Elements of art","Line, shape, form, space, texture, value and color provide a vocabulary for visual decisions.","virtual","Study the elements of art.","Create seven small studies, each emphasizing a different element."],
["Positive and negative space","Shapes and empty areas create a shared composition.","ctrl","Find shape and composition fundamentals.","Make four black-and-white cut-paper arrangements; reverse the figure and ground."],
["Balance","Symmetry, asymmetry and radial arrangements distribute visual weight differently.","virtual","Study principles of design and balance.","Create three compositions using different types of balance."],
["Rhythm and repetition","Repeating forms create rhythm; variations prevent monotony.","moma","Choose an artwork featuring repetition.","Develop a pattern with a purposeful change in spacing, scale or direction."],
["Movement and visual flow","Directional lines and repeated forms guide eye movement.","virtual","Study movement in design.","Create two compositions that guide the eye along different paths."],
["Unity and variety","A shared visual language holds a piece together while contrast adds interest.","assignment","Choose an art assignment about visual experimentation.","Make a collage that balances consistent shapes with surprising variations."],
["Emphasis and hierarchy","Contrast, scale, isolation and placement create focal points.","bucci","Study composition and value hierarchy.","Create three thumbnails with the same subject but different focal points."],
["Framing and cropping","Changing the picture boundary changes meaning and visual tension.","ctrl","Study composition fundamentals.","Crop one subject six ways; compare close, distant, centered and off-center framing."],
["Emotion and visual communication","Color, texture and shape can communicate mood without literal representation.","moma","Analyze one abstract work.","Make a nonrepresentational image communicating a chosen emotion."],
["Symbolism","Visual symbols derive meaning from context, culture and personal experience.","assignment","Study an artist who uses conceptual imagery.","Make an image using three personally meaningful symbols; explain each."],
["Composition analysis","Description, formal analysis, interpretation and evaluation are different steps in critique.","smart","Choose an artwork and study its formal analysis.","Analyze one historical artwork and create six design thumbnails using different principles."],
["Final design project","Apply design deliberately and explain your choices.","virtual","Review balance, hierarchy and unity.","Develop the strongest of your six compositions into a finished artwork; present the thumbnails and a written critique."]
]],
["ART 301","Color Theory and Painting","Painting","Intermediate","◉","#b67e57","Understand color relationships, mixing, light, temperature and expressive palettes.","Watercolor or gouache, brushes, paper, mixing palette",["color","bucci","gurney"],[
["Color wheel","Hue, value and saturation are separate properties. Pigment mixtures differ from idealized color models.","color","Read about color relationships and pigment mixing.","Make a twelve-hue wheel and label primary, secondary and tertiary mixtures."],
["Complementary and analogous colors","Complementary hues create contrast and often neutralize in mixtures; analogous hues create harmony.","bucci","Find lessons on color harmony.","Paint two small studies, one complementary and one analogous."],
["Value versus hue","Colors of different hue can share a similar value; value controls legibility.","bucci","Study value and color relationships.","Paint a monochrome study and a color version with matching value structure."],
["Warm and cool relationships","Temperature is relative to neighboring colors and lighting.","color","Read about warm and cool color.","Paint the same object with warm and cool dominant palettes."],
["Color mixing chart","A chart reveals the actual range and behavior of available pigments.","gurney","Watch a limited-palette demonstration.","Make a mixing grid using all your main pigments."],
["Neutralizing colors","Mixing opposing colors or adding neutral pigments reduces chroma.","color","Review chroma and grays.","Create three scales from saturated color to near-neutral without relying solely on black."],
["Limited palette","A restricted set of pigments encourages harmony and resourceful mixing.","gurney","Find a limited-palette painting.","Paint a still life with three pigments and paper white or white paint."],
["Light and color","Illumination, local color and surrounding surfaces influence perceived color.","bucci","Study light and shadow color.","Paint the same object in daylight and warm indoor light."],
["Reflected light","Nearby surfaces bounce colored light into shadow areas, usually without overtaking direct light values.","color","Read about reflected light.","Paint a white object beside a colored object and observe reflected color."],
["Atmospheric perspective","Distant forms often have lower contrast and reduced saturation; observe conditions rather than applying rigid rules.","gurney","Watch a landscape or plein-air demonstration.","Paint a landscape with three distinct depth zones."],
["Palette studies","A palette changes emotional tone even when subject and composition are identical.","bucci","Review color harmony.","Plan four small palette studies for one subject."],
["Final color series","Demonstrate deliberate choices in hue, value, saturation and temperature.","color","Review your color notes.","Finish four paintings of the same subject with distinct palettes and write a comparative reflection."]
]],
["ART 302","Traditional Painting Techniques","Painting","Intermediate","▧","#6c8b99","Develop watercolor control, washes, texture, layering and observational painting.","Watercolor, watercolor paper, brushes, water, cloth, pencil",["soan","gurney","mayer","met"],[
["Watercolor materials","Paper sizing, absorbency, pigment properties and brush shape influence marks.","soan","Read about watercolor materials.","Create a test sheet of paper, brush marks and pigment behavior; label results."],
["Brush control","Pressure, angle and water load determine line and wash quality.","gurney","Watch a watercolor demonstration.","Practice tapered strokes, broad washes and controlled shapes."],
["Wet-on-wet","Wet paper encourages diffusion; moisture differences create blooms.","soan","Study wet-on-wet methods.","Paint three skies with different paper moisture levels."],
["Wet-on-dry","Dry paper supports crisp edges and deliberate shapes.","soan","Study wet-on-dry methods.","Paint a leaf and a simple architectural detail with clean edges."],
["Washes and gradients","Even water distribution and a consistent bead help create smooth washes.","gurney","Observe wash techniques.","Make flat, graded and variegated washes; label successful mixtures."],
["Layering and glazing","Transparent layers modify color and value; dry layers fully before glazing.","mayer","Review watercolor materials and techniques.","Paint a three-layer tonal study and test six glazing combinations."],
["Texture and dry brush","A drier brush skips over paper texture; intentional marks suggest surfaces.","soan","Study texture techniques.","Create a texture sampler including dry brush, stippling and controlled blooms."],
["Lifting and masking","Lifting depends on pigment staining and paper strength; masking reserves light.","soan","Study methods for preserving highlights.","Test lifting and masking on scrap paper, then paint an object with highlights."],
["Composition in painting","Plan value groups and reserved highlights before committing to washes.","met","Study a watercolor in the collection.","Create three composition thumbnails and two color studies."],
["Layered observational painting","Work from light to dark while preserving paper white and controlling edges.","gurney","Watch an observational painting demonstration.","Complete a layered still-life study with a limited palette."],
["Mixed media","Test material compatibility and use line selectively to reinforce form.","mayer","Review compatible drawing and painting materials.","Combine waterproof ink and watercolor; prepare a final painting sketch."],
["Final observational watercolor","Integrate composition, brushwork, transparency and value control.","soan","Review your technique samples.","Finish a watercolor from life; save preliminary sketches and color studies, and write a process reflection."]
]],
["ART 401","Figure Drawing and Portraiture","Figure Drawing","Intermediate","♙","#a68184","Study gesture, human proportions, anatomy, facial structure and expression.","Graphite, charcoal, sketchbook, clothed or anatomy references",["proko","love","nic"],[
["Gesture","Gesture captures action and weight rather than surface detail.","love","Find beginner gesture lessons.","Complete ten 30–60 second gestures and five two-minute drawings."],
["Weight and balance","A figure's center of gravity and supporting limbs communicate stability.","love","Study balance and gesture.","Draw six standing poses; mark weight-bearing feet and action lines."],
["Human proportions","Proportion systems are guides, not rules; measure the actual reference.","proko","Study figure proportions.","Draw three clothed figures using measured landmarks."],
["Torso and pelvis","The rib cage and pelvis behave like connected volumes with changing tilt.","proko","Study torso construction.","Draw eight simplified rib cage and pelvis combinations from reference."],
["Arms and legs","Limb segments and joints determine gesture and foreshortening.","proko","Study arm and leg construction.","Complete six limb studies using simplified cylinders and joint landmarks."],
["Skeletal structure","Visible bony landmarks help locate proportions under soft tissue.","proko","Study skeletal landmarks.","Draw a simplified skeleton and annotate major landmarks."],
["Muscle groups","Large muscle masses clarify movement; avoid drawing muscles as isolated outlines.","proko","Find anatomy lessons about major muscle groups.","Make four annotated anatomy studies showing muscle groups in motion."],
["Head construction","The head can be simplified into a cranium, jaw and facial planes.","proko","Study head construction.","Draw six heads at different angles."],
["Facial features","Eyes, nose, mouth and ears sit on three-dimensional forms.","proko","Study facial features.","Draw each feature from three angles, using value to describe form."],
["Portrait values and expression","Subtle value and edge changes convey likeness and expression.","love","Find portrait or observation lessons.","Create three portrait thumbnails and a focused self-portrait study."],
["Figure and portrait project","Plan the pose, lighting and composition before refining details.","nic","Review gesture and sustained drawing exercises.","Finish one figure study and a self-portrait."],
["Final portrait","Observe individual proportions rather than idealized formulas.","proko","Review portrait lessons.","Finish a portrait of another person; present it with the figure and self-portrait and reflect on likeness."]
]],
["ART 402","Art History and Visual Culture","Art History","Intermediate","▤","#82778d","Explore global artistic traditions, historical context, interpretation and visual analysis.","Notebook, internet access, optional sketchbook",["smart","khan","timeline","met","moma","open"],[
["How to analyze art and ancient traditions","Separate description from interpretation and consider material, patronage, audience and context.","smart","Start with introductory art history and ancient art.","Analyze one ancient Egyptian or Mesopotamian work in 200 words."],
["Greek and Roman art","Classical ideals, civic identity, religion and political power shaped art and architecture.","timeline","Explore ancient Greece and Rome.","Compare a Greek sculpture and Roman portrait using two images and a written analysis."],
["Asian and Indigenous traditions","Art histories are not a single European timeline. Consider local histories and meanings.","smart","Explore Asian art and art of the Americas.","Compare two works from distinct traditions without assuming shared symbolism."],
["Medieval and Byzantine art","Materials, iconography and sacred spaces reflect religious and political contexts.","smart","Explore Byzantine and medieval European art.","Sketch and analyze a mosaic or illuminated manuscript; explain its context."],
["Islamic art and global exchange","Patterns, calligraphy, architecture and trade show diverse practices across regions.","timeline","Study Islamic art and cross-cultural exchange.","Analyze a work's materials and ornament; trace one historical connection."],
["Renaissance","Humanism, patronage and experiments in perspective influenced Renaissance art.","khan","Explore Renaissance art.","Compare two Renaissance works; diagram the perspective in one."],
["Baroque and Rococo","Drama, movement, theatrical light and ornament served different patrons and purposes.","smart","Explore Baroque and Rococo.","Analyze lighting in one work and compare it with a Rococo composition."],
["Romanticism and Realism","Artists responded differently to industrialization, nature, politics and ordinary life.","khan","Study Romanticism and Realism.","Write a comparison of two works and produce a small study inspired by one."],
["Impressionism and Post-Impressionism","Color, perception, modern life and experimental brushwork challenged academic conventions.","moma","Explore modern painting and related museum essays.","Compare two works and make a small color or brushwork study."],
["Modern art and abstraction","Modernism included many competing responses to new technologies, politics and traditions.","moma","Explore Cubism, abstraction and modern art.","Choose two movements and explain their formal differences and context."],
["Contemporary visual culture","Contemporary artists work across media and often question identity, institutions and representation.","assignment","Watch an episode about a contemporary artist.","Analyze one contemporary work; choose three artists from separate periods for your final project."],
["Final comparative project","Support interpretations with visual evidence and reliable historical sources.","smart","Review relevant artist and movement essays.","Compare three artists from different periods in 500–700 words with citations. Create an original artwork inspired by one and explain the connection."]
]],
["ART 501","Advanced Traditional Media and Illustration","Illustration","Intermediate–advanced","❧","#6a8461","Explore graphite, charcoal, ink, nature studies, botanical art and narrative illustration.","Graphite, charcoal, waterproof pens, watercolor, paper, natural references",["ink","dunn","realism","gurney","met"],[
["Advanced graphite","Use layered marks and careful value grouping to create believable form.","dunn","Study shading and textures.","Create a sustained graphite study of a natural object."],
["Charcoal","Charcoal supports broad masses, soft edges and lifted highlights.","proko","Find charcoal drawing demonstrations.","Create two tonal charcoal studies with different edge treatments."],
["Mixed graphite and charcoal","Combining media requires testing adhesion, value range and surface texture.","mayer","Read about drawing materials.","Make a mixed-media test and one finished tonal study."],
["Ink line weight","Ink requires deliberate decisions; line variation suggests light, depth and emphasis.","ink","Study line and pen control.","Create a line-weight chart and draw three natural objects."],
["Hatching and ink textures","Mark spacing and direction affect value and form.","dunn","Study hatching, cross-hatching and stippling.","Make eight ink textures and a finished small ink illustration."],
["Botanical observation","Careful observation of growth patterns and proportions makes botanical drawings convincing.","met","Explore botanical and natural history-related artwork.","Draw one plant from three angles and label visible structures."],
["Leaves and flowers","Study venation, petal arrangement and overlapping forms.","gurney","Find observational nature studies.","Complete a detailed leaf and flower study in graphite and ink."],
["Nature and landscape","Use simplified value masses and selective texture to convey environment.","gurney","Watch plein-air or nature sketching.","Create four landscape thumbnails and one detailed natural-object study."],
["Mixed media experiments","Test media combinations before committing to a final piece.","mayer","Study material compatibility.","Create four mixed-media samples and choose a preferred combination."],
["Symbolism and narrative","Composition, gesture, setting and objects can imply a story.","realism","Read about visual storytelling and reference gathering.","Develop an illustration concept using three thumbnails and a reference sheet."],
["Related illustration series","A consistent palette, subject or mark-making language unifies related images.","ink","Review preferred techniques.","Plan three related illustrations using at least two media; begin the first two."],
["Final illustration collection","Refine consistency and present the collection as a deliberate whole.","realism","Review your process notes.","Finish three related illustrations using at least two traditional media; write a short series statement."]
]],
["ART 502","Personal Style, Concept Development and Portfolio","Artistic Development","Advanced","✦","#9b8170","Develop artistic voice, cohesive collections, critique, statements and portfolio presentation.","Existing artwork, sketchbook, chosen media, camera or scanner",["fear","assignment","moma","met"],[
["Artistic identity","Personal style emerges through recurring choices, interests and practice.","fear","Read about making art and creative uncertainty.","Review ten previous works and identify recurring themes, strengths and challenges."],
["Artist research","Study an artist's decisions rather than merely copying surface style.","assignment","Choose a contemporary artist episode.","Write a short analysis of one artist and make a technique study."],
["Concept development","Begin with questions, experiences or subjects that matter to you.","fear","Review passages about continuing creative work.","Brainstorm ten concepts and narrow them to three."],
["Visual reference boards","Research images, objects, color and textures while documenting sources.","met","Explore relevant museum works.","Create a reference board and six thumbnails for your chosen theme."],
["Symbolism and storytelling","Recurring visual choices can build meaning across a series.","assignment","Study conceptual or narrative art.","Create an original symbolic artwork and explain your visual decisions."],
["Cohesive collections","A collection benefits from shared constraints but needs individual variation.","moma","Explore an artist's body of work.","Plan a series of six to eight pieces with a consistent direction."],
["Production I","Develop multiple works in parallel and compare their visual relationships.","fear","Read about persistence and process.","Begin two or three series works; document iterations."],
["Production II","Respond to discoveries without losing the collection's central idea.","assignment","Study an artist's creative process.","Develop two or three further works; refine the earlier pieces."],
["Critique and revision","Describe, analyze, interpret and evaluate; convert critique into concrete revisions.","smart","Review formal analysis approaches.","Critique the series and revise at least two pieces."],
["Artist statement and biography","A statement explains the work's ideas and methods; a biography summarizes relevant experience.","moma","Read artist information and exhibition text.","Draft a 150–250 word artist statement and a concise biography."],
["Portfolio development","Select, sequence, photograph and document work consistently.","assignment","Review how artists present projects.","Finish remaining works; photograph or scan pieces and add title, medium, dimensions and date."],
["Final portfolio presentation","Present a coherent body of work and evaluate your development.","fear","Review your early course reflections.","Assemble six to eight finished works, an artist statement and a portfolio. Write a reflection identifying your next three learning goals."]
]]
];
const courses=rawCourses.map(([id,title,category,level,icon,color,description,materials,refs,weeks])=>({id,title,category,level,icon,color,description,materials,refs,weeks:weeks.map(([title,lesson,resource,reading,task],i)=>({id:id.replace(" ","-")+"-w"+(i+1),title,lesson,resource,reading,task,number:i+1}))}));

// Curated weekly viewing: direct watch links or individual instructor video pages.
Object.assign(resources, {
  "video_line": [
    "Alphonso Dunn — Tips on varying line-weight | How to use Thick & Thin Lines",
    "https://www.youtube.com/watch?v=Q7c330ATRts",
    "Video lesson"
  ],
  "video_hatch": [
    "Alphonso Dunn — Top 3 Cross Hatching Mistakes | Tips on how to avoid them",
    "https://www.youtube.com/watch?v=G-279TvNv1A",
    "Video lesson"
  ],
  "video_simple": [
    "Alphonso Dunn — Urban Sketching Series Pt 5 | Tips on how to simplify what you see",
    "https://www.youtube.com/watch?v=dF5Hgow1tPs",
    "Video lesson"
  ],
  "video_emphasis": [
    "Alphonso Dunn — Urban Sketching Series Pt 4 | Tips on how to create emphasis",
    "https://www.youtube.com/watch?v=AXdaVHgyqKM",
    "Video lesson"
  ],
  "video_frame": [
    "Alphonso Dunn — Urban Sketching Series Pt 2 | 3 ways to frame your Scene",
    "https://www.youtube.com/watch?v=9tvpLi1IVqY",
    "Video lesson"
  ],
  "video_iris": [
    "Alphonso Dunn — Watercolor | Pen & Ink Study e4 | Iris Flower",
    "https://www.youtube.com/watch?v=F7iNGfEiU50",
    "Video lesson"
  ],
  "video_primaries": [
    "Alphonso Dunn — Watercolor Primaries | Red Blue Yellow vs Magenta Cyan Yellow",
    "https://www.youtube.com/watch?v=CdWOcdg-pls",
    "Video lesson"
  ],
  "video_palette": [
    "Alphonso Dunn — Tips on How to Select Colors for a Basic Watercolor Palette",
    "https://www.youtube.com/watch?v=x2mhX3IsPMw",
    "Video lesson"
  ],
  "video_shape": [
    "Proko — 7 Ways Simple Shapes Can Improve Your Drawings",
    "https://www.proko.com/course-lesson/7-ways-simple-shapes-can-improve-your-drawings",
    "Video lesson"
  ],
  "video_measure": [
    "Proko — How to Draw Accurate Proportions",
    "https://www.proko.com/course-lesson/how-to-draw-accurate-proportions",
    "Video lesson"
  ],
  "video_shade": [
    "Proko — Practical Guide to Realistic Shading",
    "https://www.proko.com/course-lesson/practical-guide-to-realistic-shading",
    "Video lesson"
  ],
  "video_shadow": [
    "Proko — How to Shade a Drawing",
    "https://www.proko.com/course-lesson/how-to-shade-a-drawing",
    "Video lesson"
  ],
  "video_gesture": [
    "Proko — How to Draw Gesture – Step by Step",
    "https://www.youtube.com/watch?v=8j39NqwL7s4",
    "Video lesson"
  ],
  "video_balance": [
    "Love Life Drawing — 3 Easy Steps to Balanced Poses",
    "https://www.youtube.com/watch?v=PLBhO-4YEww",
    "Video lesson"
  ],
  "video_bean": [
    "Proko — How to Simplify the Motion of the Torso – The Bean",
    "https://www.proko.com/course-lesson/how-to-simplify-the-motion-of-the-torso-the-bean",
    "Video lesson"
  ],
  "video_mannequin": [
    "Proko — Mannequinization – Structure of the Human Body",
    "https://www.proko.com/course-lesson/mannequinization-structure-of-the-human-body",
    "Video lesson"
  ],
  "video_landmark": [
    "Proko — Landmarks of the Human Body",
    "https://www.proko.com/course-lesson/landmarks-of-the-human-body",
    "Video lesson"
  ],
  "video_bones": [
    "Proko — How to Draw Arm Bones – Anatomy for Artists",
    "https://www.proko.com/course-lesson/how-to-draw-arm-bones-anatomy-for-artists",
    "Video lesson"
  ],
  "video_head": [
    "Proko — How to Draw the Head from Any Angle",
    "https://www.proko.com/course-lesson/how-to-draw-the-head-from-any-angle",
    "Video lesson"
  ],
  "video_harmony": [
    "Marco Bucci — Colour Harmony – 10 Minutes To Better Painting – Episode 5",
    "https://www.youtube.com/watch?v=4LhcNbFMkTw",
    "Video lesson"
  ],
  "video_falloff": [
    "Marco Bucci — Master This Color Transition In Your Paintings",
    "https://www.youtube.com/watch?v=UnxLy71xuPk",
    "Video lesson"
  ],
  "video_wetdry": [
    "James Gurney — Watercolor: Wet and Dry",
    "https://www.youtube.com/watch?v=dMlJ31Cl7sQ",
    "Video lesson"
  ],
  "video_atmosphere": [
    "James Gurney — Techniques for Mood and Atmosphere in Watercolor and Gouache",
    "https://www.youtube.com/watch?v=o6U2ipuK8VY",
    "Video lesson"
  ],
  "video_limited": [
    "James Gurney — Painting a Hearse in a Limited Palette",
    "https://gurneyjourney.blogspot.com/2015/10/painting-hearse-in-limited-palette.html",
    "Video lesson"
  ],
  "video_charcoal": [
    "The Virtual Instructor — Charcoal Drawing Techniques",
    "https://thevirtualinstructor.com/charcoal.html",
    "Video lesson"
  ],
  "video_pen": [
    "The Virtual Instructor — Basic Pen and Ink Techniques",
    "https://thevirtualinstructor.com/penandink.html",
    "Video lesson"
  ],
  "video_perspective": [
    "The Virtual Instructor — Two Point Perspective",
    "https://thevirtualinstructor.com/twopointperspective.html",
    "Video lesson"
  ],
  "video_space": [
    "The Virtual Instructor — Cut Paper Image – Using Positive and Negative Space",
    "https://thevirtualinstructor.com/cut-paper-positive-and-negative-space.html",
    "Video lesson"
  ],
  "video_focal": [
    "The Virtual Instructor — 5 Ways to Create a Focal Point in Artwork",
    "https://thevirtualinstructor.com/how-to-create-focal-points.html",
    "Video lesson"
  ],
  "video_movement": [
    "The Virtual Instructor — Composition in Art Part 2 – Eye Movement",
    "https://thevirtualinstructor.com/composition2.html",
    "Video lesson"
  ],
  "video_wheel": [
    "The Virtual Instructor — Color Theory – The Elements of Art",
    "https://thevirtualinstructor.com/Color.html",
    "Video lesson"
  ],
  "video_water": [
    "The Virtual Instructor — 12 Watercolor Painting Tips",
    "https://thevirtualinstructor.com/watercolor-painting-tips.html",
    "Video lesson"
  ],
  "video_trees": [
    "The Virtual Instructor — How to Paint Trees with Watercolor",
    "https://thevirtualinstructor.com/how-to-paint-trees-watercolor.html",
    "Video lesson"
  ],
  "video_dog": [
    "The Virtual Instructor — Watercolor Lesson – How to Paint a Dog",
    "https://thevirtualinstructor.com/watercolor-lesson-paint-dog.html",
    "Video lesson"
  ],
  "video_octopus": [
    "The Virtual Instructor — Line and Wash Lesson – Octopus",
    "https://thevirtualinstructor.com/line-wash-pen-watercolor-octopus.html",
    "Video lesson"
  ],
  "video_portrait": [
    "The Virtual Instructor — Graphite Portrait – Step by Step",
    "https://thevirtualinstructor.com/graphite-portrait.html",
    "Video lesson"
  ],
  "video_mixed": [
    "The Virtual Instructor — Mixed Media Drawing Lesson – Great White Shark",
    "https://thevirtualinstructor.com/mixed-media-drawing-lesson-great-white-shark.html",
    "Video lesson"
  ],
  "video_critique": [
    "The Art Assignment — How to Critique",
    "https://www.youtube.com/watch?v=9neybpOvjaQ",
    "Video lesson"
  ],
  "video_abstract": [
    "The Art Assignment — The Case for Abstraction",
    "https://www.youtube.com/watch?v=96hl5J47c3k",
    "Video lesson"
  ],
  "video_copy": [
    "The Art Assignment — The Case for Copying",
    "https://www.youtube.com/watch?v=6dIQW4DRrp8",
    "Video lesson"
  ],
  "video_egypt": [
    "Smarthistory — King Menkaure and queen",
    "https://smarthistory.org/king-menkaure-mycerinus-and-queen/",
    "Video lesson"
  ],
  "video_greek": [
    "Smarthistory — Polykleitos, Doryphoros (Spear-Bearer)",
    "https://smarthistory.org/polykleitos-doryphoros-spear-bearer/",
    "Video lesson"
  ],
  "video_roman": [
    "Smarthistory — Augustus of Primaporta",
    "https://smarthistory.org/augustus-of-primaporta/",
    "Video lesson"
  ],
  "video_maya": [
    "Smarthistory — Chakalte’, Relief with Enthroned Ruler",
    "https://smarthistory.org/chakalte-ruler/",
    "Video lesson"
  ],
  "video_china": [
    "Smarthistory — Gong Xian, Eight Views of Landscape",
    "https://smarthistory.org/gong-xian-eight-views-of-landscape/",
    "Video lesson"
  ],
  "video_byzantine": [
    "Smarthistory — San Vitale and the Justinian and Theodora Mosaics",
    "https://smarthistory.org/san-vitale",
    "Video lesson"
  ],
  "video_renaissance": [
    "Smarthistory — Leonardo, Last Supper",
    "https://smarthistory.org/leonardo-last-supper/",
    "Video lesson"
  ],
  "video_baroque": [
    "Khan Academy / Smarthistory — Caravaggio, Calling of Saint Matthew",
    "https://www.khanacademy.org/humanities/renaissance-reformation/baroque-art1/baroque-italy/v/caravaggios-calling-of-saint-matthew",
    "Video lesson"
  ],
  "video_rococo": [
    "Smarthistory — Jean-Honoré Fragonard, The Swing",
    "https://smarthistory.org/jean-honore-fragonard-the-swing/",
    "Video lesson"
  ],
  "video_romantic": [
    "Smarthistory — Delacroix, Liberty Leading the People",
    "https://smarthistory.org/delacroix-liberty-leading-the-people",
    "Video lesson"
  ],
  "video_realist": [
    "Smarthistory — Gustave Courbet, A Burial at Ornans",
    "https://smarthistory.org/gustave-courbet-a-burial-at-ornans/",
    "Video lesson"
  ],
  "video_monet": [
    "Smarthistory — Claude Monet, The Gare Saint-Lazare",
    "https://smarthistory.org/monet-the-gare-saint-lazare/",
    "Video lesson"
  ],
  "video_vangogh": [
    "Smarthistory — Vincent van Gogh, The Starry Night",
    "https://smarthistory.org/van-gogh-the-starry-night/",
    "Video lesson"
  ],
  "video_style": [
    "Art Prof — How Do I Find My Art Style?",
    "https://artprof.org/pro-development/how-do-i-find-my-art-style/",
    "Video lesson"
  ],
  "video_refs": [
    "Art Prof — How to Choose Reference Photos for Your Art",
    "https://artprof.org/learn/fundamentals/how-to-choose-reference-photos-for-your-art/",
    "Video lesson"
  ],
  "video_statement": [
    "Art Prof — How to Write an Artist Statement",
    "https://artprof.org/pro-development/business-selling/artist-business-track-week-1/",
    "Video lesson"
  ],
  "video_photo": [
    "Art Prof — How To Photograph Your 2D & 3D Art",
    "https://artprof.org/learn/fundamentals/photography/how-to-photograph-your-2d-3d-art/",
    "Video lesson"
  ],
  "video_portfolio": [
    "Art Prof — Painting Portfolio Critique",
    "https://artprof.org/pro-development/critiques/painting-portfolio-critique/",
    "Video lesson"
  ],
  "video_mistakes": [
    "Art Prof — Worst MFA Portfolio Mistakes",
    "https://artprof.org/art-school/worst-mfa-portfolio-mistakes/",
    "Video lesson"
  ]
});
const weeklyVideoPlan=[
  [
    [
      "line",
      "Observe how thick and thin lines affect depth."
    ],
    [
      "shape",
      "Identify geometric simplifications; apply them to solid forms."
    ],
    [
      "measure",
      "Practice the comparative measuring methods."
    ],
    [
      "shade",
      "Study the value range and shading sequence."
    ],
    [
      "shadow",
      "Identify the light and shadow families."
    ],
    [
      "hatch",
      "Compare the direction and density of texture marks."
    ],
    [
      "perspective",
      "Apply the vanishing point construction."
    ],
    [
      "simple",
      "Block in the largest shapes before detail."
    ],
    [
      "measure",
      "Focus on the negative shapes section."
    ],
    [
      "frame",
      "Compare cropping and framing alternatives."
    ],
    [
      "shade",
      "Revisit the shading sequence during a sustained study."
    ],
    [
      "critique",
      "Use the critique framework to review your finished still life."
    ]
  ],
  [
    [
      "shape",
      "Observe how shape choices establish a design; review the other elements in your reading."
    ],
    [
      "space",
      "Study reversible figure-ground arrangements."
    ],
    [
      "frame",
      "Compare placement and visual weight in each framing option."
    ],
    [
      "abstract",
      "Look for repeated forms and intervals in the examples."
    ],
    [
      "movement",
      "Trace the paths that guide the eye."
    ],
    [
      "harmony",
      "Transfer the principle of harmony and variety to your collage."
    ],
    [
      "focal",
      "Compare different ways to establish emphasis."
    ],
    [
      "frame",
      "Practice the three framing approaches."
    ],
    [
      "abstract",
      "Identify how nonrepresentational choices convey mood."
    ],
    [
      "rococo",
      "Identify symbols and interpret their role in the painting."
    ],
    [
      "critique",
      "Distinguish observations from evaluations."
    ],
    [
      "emphasis",
      "Apply the demonstrated emphasis techniques to your final composition."
    ]
  ],
  [
    [
      "wheel",
      "Mix and label your own pigment wheel."
    ],
    [
      "harmony",
      "Compare complementary and analogous relationships."
    ],
    [
      "falloff",
      "Separate changes in value from changes in hue."
    ],
    [
      "trees",
      "Identify relative warm and cool color choices."
    ],
    [
      "primaries",
      "Compare the primary mixtures with your own pigments."
    ],
    [
      "harmony",
      "Observe how reduced chroma supports color harmony."
    ],
    [
      "limited",
      "Observe how a few pigments produce varied mixtures."
    ],
    [
      "falloff",
      "Track how light intensity changes color."
    ],
    [
      "falloff",
      "Pay attention to how illumination changes across a form; observe reflected light from life."
    ],
    [
      "atmosphere",
      "Observe contrast and color relationships at different depths."
    ],
    [
      "palette",
      "Select pigments for your four studies."
    ],
    [
      "harmony",
      "Revisit color relationships as you evaluate the final series."
    ]
  ],
  [
    [
      "water",
      "Note the materials and preparation tips."
    ],
    [
      "wetdry",
      "Observe brush load and changes in brushwork."
    ],
    [
      "wetdry",
      "Focus on wet passages before the dry-brush details."
    ],
    [
      "wetdry",
      "Focus on the dry passages and crisp marks."
    ],
    [
      "water",
      "Study the wash advice and compare your three tests."
    ],
    [
      "dog",
      "Observe how successive washes develop value."
    ],
    [
      "wetdry",
      "Observe the dry-brush texture technique."
    ],
    [
      "water",
      "Review water control; test lifting and masking separately using the assigned book."
    ],
    [
      "atmosphere",
      "Observe how large value and color masses establish the scene."
    ],
    [
      "dog",
      "Study the layered painting sequence; apply it to your own still life."
    ],
    [
      "octopus",
      "Observe the interaction of line and watercolor."
    ],
    [
      "trees",
      "Review the painting sequence and adapt it to your final subject."
    ]
  ],
  [
    [
      "gesture",
      "Follow the timed gesture demonstration."
    ],
    [
      "balance",
      "Locate the line of gravity in standing poses."
    ],
    [
      "measure",
      "Use comparative measurement on clothed figure references."
    ],
    [
      "bean",
      "Study the rib cage and pelvis tilt."
    ],
    [
      "mannequin",
      "Simplify limbs as interconnected volumes."
    ],
    [
      "landmark",
      "Locate visible bony reference points.",
      "bones"
    ],
    [
      "mannequin",
      "Observe large anatomical masses; consult your anatomy references for individual muscles."
    ],
    [
      "head",
      "Construct the head from several angles."
    ],
    [
      "portrait",
      "Observe placement and shading of features."
    ],
    [
      "portrait",
      "Study value and edge control in a finished portrait."
    ],
    [
      "gesture",
      "Review gesture before the sustained figure project."
    ],
    [
      "portrait",
      "Compare your finished portrait process with the demonstration."
    ]
  ],
  [
    [
      "egypt",
      "Observe how description and historical context support interpretation."
    ],
    [
      "greek",
      "Compare Greek ideals with Roman political imagery.",
      "roman"
    ],
    [
      "china",
      "Compare distinct cultural contexts rather than assuming common meanings.",
      "maya"
    ],
    [
      "byzantine",
      "Analyze the mosaics and sacred setting."
    ],
    [
      "byzantine",
      "Compare the Byzantine treatment of ornament with the Islamic work in your supplemental reading."
    ],
    [
      "renaissance",
      "Diagram the perspective and composition."
    ],
    [
      "baroque",
      "Compare dramatic lighting with Rococo ornament.",
      "rococo"
    ],
    [
      "romantic",
      "Compare Romanticism and Realism using visual evidence.",
      "realist"
    ],
    [
      "monet",
      "Compare brushwork and color with Post-Impressionism.",
      "vangogh"
    ],
    [
      "abstract",
      "Identify the development of abstraction."
    ],
    [
      "copy",
      "Consider originality and appropriation in contemporary visual culture."
    ],
    [
      "critique",
      "Use a structured critique alongside historical sources for your comparison."
    ]
  ],
  [
    [
      "shade",
      "Study layered graphite values."
    ],
    [
      "charcoal",
      "Practice charcoal application and lifting."
    ],
    [
      "mixed",
      "Identify how different drawing materials contribute to the result."
    ],
    [
      "line",
      "Use varied line weights to describe depth."
    ],
    [
      "hatch",
      "Practice consistent hatching and cross-hatching.",
      "pen"
    ],
    [
      "iris",
      "Observe the structure and proportions of the flower."
    ],
    [
      "iris",
      "Focus on petal overlaps and ink marks."
    ],
    [
      "atmosphere",
      "Observe simplification and selective detail in a landscape."
    ],
    [
      "mixed",
      "Identify useful combinations of traditional media."
    ],
    [
      "refs",
      "Choose appropriate references for your narrative concept."
    ],
    [
      "octopus",
      "Adapt a consistent line-and-wash technique across the series."
    ],
    [
      "portfolio",
      "Assess the consistency of the finished illustration collection."
    ]
  ],
  [
    [
      "style",
      "Identify repeated artistic decisions and interests."
    ],
    [
      "copy",
      "Consider the distinction between learning and copying."
    ],
    [
      "style",
      "Use the discussion to identify ideas worth developing."
    ],
    [
      "refs",
      "Build a documented reference board."
    ],
    [
      "rococo",
      "Observe how recurring objects can carry symbolic meaning."
    ],
    [
      "portfolio",
      "Assess coherence and variety across multiple works."
    ],
    [
      "style",
      "Focus on experimentation and repeated practice."
    ],
    [
      "limited",
      "Observe the artist’s process and adapt it to your series."
    ],
    [
      "critique",
      "Translate critique into concrete revisions."
    ],
    [
      "statement",
      "Draft and revise a clear statement."
    ],
    [
      "photo",
      "Document your work accurately and consistently."
    ],
    [
      "mistakes",
      "Apply the portfolio selection and presentation advice."
    ]
  ]
];
// Preserve all published course, week and assignment IDs. Keep books as supplemental reading.
const channelKeys=new Set(["proko","dunn","bucci","gurney","love","assignment"]);
for(const key of channelKeys)resources[key][2]="Optional channel";
for(let ci=0;ci<courses.length;ci++){
 const course=courses[ci];
 course.refs=course.refs.filter(k=>!channelKeys.has(k));
 for(let wi=0;wi<course.weeks.length;wi++){
  const w=course.weeks[wi], [primary,focus,...extra]=weeklyVideoPlan[ci][wi];
  const previous=w.resource;
  w.videoResources=[primary,...extra].map(k=>"video_"+k);
  w.supplementalResources=resources[previous][2]==="Book"||!channelKeys.has(previous)&&["smart","khan","timeline","met","moma","ctrl","drawabox","open"].includes(previous)?[previous]:[];
  w.resource=w.videoResources[0];
  w.reading=focus+(w.supplementalResources.length?" Supplemental study: "+w.reading:"");
 }
}

// Targeted supplementary videos for reflected light, Islamic art and facial anatomy.
Object.assign(resources,{
 video_bounce:["Marco Bucci — Understanding Shadow Colors (Ambient Light Part 2)","https://www.youtube.com/watch?v=gwLQ0cDb4cE","Video lesson"],
 video_pyxis:["Smarthistory — Khalaf, Pyxis","https://smarthistory.org/khalaf-pyxis/","Video lesson"],
 video_eye:["Proko — How to Draw Eyes – Anatomy and Structure","https://www.proko.com/course-lesson/how-to-draw-eyes-anatomy-and-structure","Video lesson"]
});
for(const [ci,wi,key,focus] of [[2,8,"video_bounce","Observe how light bouncing from nearby surfaces affects shadow colors. Read about reflected light in Color and Light."],[5,4,"video_pyxis","Examine the ivory carving and its cultural context in Umayyad Spain. Explore related Islamic art in the Met timeline."],[4,8,"video_eye","Study the anatomy and placement of facial features, beginning with the eye. Use the portrait demonstration as a companion."]]){
 const w=courses[ci].weeks[wi];w.videoResources=[key,...w.videoResources.filter(k=>k!==key)];w.resource=key;w.reading=focus;
}

// Expanded assignment viewing sequences: concepts, techniques, application and critique.
Object.assign(resources,{
  "video_structure": [
    "Proko — Structure Basics: Making Things Look 3D",
    "https://www.proko.com/course-lesson/structure-basics-making-things-look-3d",
    "Video lesson"
  ],
  "video_cylinders": [
    "Proko — How to Draw Cylinders and Ellipses",
    "https://www.proko.com/course-lesson/how-to-draw-cylinders-and-ellipses",
    "Video lesson"
  ],
  "video_rib": [
    "Proko — Anatomy of the Rib Cage",
    "https://www.proko.com/course-lesson/anatomy-of-the-rib-cage",
    "Video lesson"
  ],
  "video_pelvis": [
    "Proko — How to Draw the Rib Cage (rib cage and pelvis construction)",
    "https://www.proko.com/course-lesson/how-to-draw-the-rib-cage",
    "Video lesson"
  ],
  "video_deltoid": [
    "Proko — How to Draw Deltoids: Anatomy for Artists",
    "https://www.proko.com/course-lesson/how-to-draw-deltoids-anatomy-for-artists",
    "Video lesson"
  ],
  "video_nose": [
    "Proko — How to Draw a Nose: Anatomy and Structure",
    "https://www.youtube.com/watch?v=nWZZ3SFmDS8",
    "Video lesson"
  ],
  "video_lips": [
    "Proko — How to Draw Lips: Anatomy and Structure",
    "https://www.youtube.com/watch?v=Xq3aHSuKRyg",
    "Video lesson"
  ],
  "video_ears": [
    "Proko — How to Draw Ears: Anatomy and Structure",
    "https://www.youtube.com/watch?v=Yqgw_iMWwlw",
    "Video lesson"
  ],
  "video_lipdemo": [
    "Proko — How to Draw Lips: Step by Step",
    "https://www.proko.com/course-lesson/how-to-draw-lips-step-by-step",
    "Video lesson"
  ],
  "video_eardemo": [
    "Proko — How to Draw Ears: Step by Step",
    "https://www.proko.com/course-lesson/how-to-draw-ears-step-by-step",
    "Video lesson"
  ],
  "video_temperature": [
    "Marco Bucci — Learning Color Temperature Will Change How You Paint",
    "https://www.youtube.com/watch?v=vdvOGfWYxqk",
    "Video lesson"
  ],
  "video_hsv": [
    "Marco Bucci — Color Theory Basics for Digital Painters",
    "https://www.youtube.com/watch?v=P0P8iGs2jWI",
    "Video lesson"
  ],
  "video_principles": [
    "Judy’s Art Buzz Centre — Elements and Principles of Design",
    "https://www.youtube.com/watch?v=RV55srVwWMM",
    "Video lesson"
  ],
  "video_wash3": [
    "3 Watercolor Washes Every Beginner Needs to Know: Flat, Graded & Variegated",
    "https://www.youtube.com/watch?v=fWYJcNzRWXE",
    "Video lesson"
  ],
  "video_spring": [
    "Watercolor by Shibasaki — Why do pro watercolors glow? Flat washes and wet-in-wet",
    "https://www.youtube.com/watch?v=VekRx2NrrXE",
    "Video lesson"
  ],
  "video_mask": [
    "The Mind of Watercolor — Masking Fluid Application",
    "https://www.youtube.com/watch?v=MNhyXeKdIkY",
    "Video lesson"
  ],
  "video_lift": [
    "The Mind of Watercolor — Lifting Watercolor",
    "https://www.youtube.com/watch?v=441zE7tETQs",
    "Video lesson"
  ],
  "video_maskbob": [
    "Watercolor with Bob — How to Use Masking in Watercolor",
    "https://www.watercolorwithbob.com/course/?lesson=6.3",
    "Video lesson"
  ],
  "video_glaze": [
    "Watercolor Academy — Wet-on-Wet Glazing Watercolor Painting Technique",
    "https://watercoloracademy.com/watercolor-lessons/wet-on-wet-glazing-watercolor-painting-technique",
    "Video lesson"
  ],
  "video_onepoint": [
    "The Virtual Instructor — One Point Perspective (full lesson)",
    "https://www.classcentral.com/course/youtube-one-point-perspective-full-lesson-133581",
    "Video lesson"
  ],
  "video_formal": [
    "Smarthistory — How to Do Visual (Formal) Analysis",
    "https://smarthistory.org/visual-analysis/",
    "Video lesson"
  ],
  "video_ur": [
    "Smarthistory — Standard of Ur and Other Objects from the Royal Graves",
    "https://smarthistory.org/standard-of-ur-2/",
    "Video lesson"
  ],
  "video_kells": [
    "Smarthistory — The Book of Kells",
    "https://smarthistory.org/the-astonishing-book-of-kells/",
    "Video lesson"
  ],
  "video_mosque": [
    "Smarthistory — Mimar Sinan, Rüstem Pasha Mosque, Istanbul",
    "https://smarthistory.org/mimar-sinan-rustem-pasha-mosque-istanbul/",
    "Video lesson"
  ],
  "video_geometry": [
    "Smarthistory / TED-Ed — The Complex Geometry of Islamic Design",
    "https://smarthistory.org/geometry-islamic-design/",
    "Video lesson"
  ],
  "video_exchange": [
    "Smarthistory — Sacred Geometry in a Mudéjar-Style Ceiling",
    "https://smarthistory.org/mudejar-ceiling/",
    "Video lesson"
  ],
  "video_cubism": [
    "Smarthistory — Pablo Picasso and the New Language of Cubism",
    "https://smarthistory.org/picasso-guitar/",
    "Video lesson"
  ],
  "video_collage": [
    "Smarthistory — Picasso, Still Life with Chair Caning",
    "https://smarthistory.org/picasso-still-life-with-chair-caning/",
    "Video lesson"
  ],
  "video_leger": [
    "Smarthistory / MoMA — Fernand Léger, Contrast of Forms",
    "https://smarthistory.org/fernand-leger-contrast-of-forms/",
    "Video lesson"
  ],
  "video_paintpicasso": [
    "Smarthistory / MoMA — How to Paint Like Pablo Picasso (Cubism)",
    "https://smarthistory.org/how-to-paint-like-pablo-picasso-cubism/",
    "Video lesson"
  ],
  "video_thumb": [
    "Art Prof — Guide to Thumbnail Sketches",
    "https://artprof.org/learn/tutorials-media/drawing/thumbnail-sketches/",
    "Video lesson"
  ],
  "video_mindmap": [
    "Art Prof — Brainstorming Track, Lesson 2: Mind Maps",
    "https://artprof.org/learn/fundamentals/brainstorming/brainstorming-track-lesson-2/",
    "Video lesson"
  ],
  "video_brain": [
    "Art Prof — Brainstorming for Artists",
    "https://artprof.org/learn/fundamentals/brainstorming/brainstorming/",
    "Video lesson"
  ],
  "video_brainDemo": [
    "Art Prof — Step by Step Brainstorming Demo",
    "https://artprof.org/learn/fundamentals/step-by-step-brainstorming-demo/",
    "Video lesson"
  ],
  "video_artcrit": [
    "Art Prof — How to Critique Art",
    "https://artprof.org/learn/fundamentals/critiques-how-to/how-to-critique-art/",
    "Video lesson"
  ],
  "video_narrative": [
    "Art Prof — Personal Narratives Track: Remembered Place",
    "https://artprof.org/learn/tutorials-topic/illustration/personal-narratives-track-lesson-3/",
    "Video lesson"
  ],
  "video_inkstory": [
    "Art Prof — Pen & Ink Wash Illustration",
    "https://artprof.org/learn/pen-ink-wash-illustration/",
    "Video lesson"
  ],
  "video_statementGuide": [
    "Art Prof — Guide to Artist Statements",
    "https://artprof.org/pro-development/how-to-write-an-artist-statement/",
    "Video lesson"
  ],
  "video_statementTips": [
    "Art Prof — MFA Portfolios Track: Statements",
    "https://artprof.org/art-school/mfa-programs-art-school/mfa-portfolios-track-lesson-2/",
    "Video lesson"
  ]
});
const assignmentViewingPlan=[
  [
    [
      "line pen hatch",
      "Pressure and contour; thick/thin lines; hatching, cross-hatching and stippling. Apply line variation to a small still life."
    ],
    [
      "shape structure cylinders simple",
      "Simplify silhouettes into solid boxes, spheres, cones and cylinders; combine volumes and show cross-contours."
    ],
    [
      "measure shape simple",
      "Compare height and width, measure angles and alignments, and correct the overall block-in."
    ],
    [
      "shade shadow structure",
      "Build a value scale; map light and shadow on the cube, cylinder and sphere; transition from broad values to details."
    ],
    [
      "shadow shade bounce structure",
      "Distinguish light, core shadow, reflected light and cast shadow; apply the same illumination to three forms."
    ],
    [
      "hatch pen shade falloff",
      "Vary mark density and direction, hard/soft edges and tonal transitions; observe each material’s distinctive reflections."
    ],
    [
      "onepoint perspective structure cylinders",
      "Horizon and vanishing points; one-point room construction; two-point boxes and buildings; volumes in perspective."
    ],
    [
      "simple shape structure cylinders",
      "Overall envelope, construction lines, ellipses, planes, overlaps and selective detail."
    ],
    [
      "space measure shape simple",
      "Recognize negative shapes, check their proportions, and compare figure-ground with contour drawing."
    ],
    [
      "frame focal thumb movement",
      "Arrange objects, explore thumbnail crops, establish focal points and direct visual flow."
    ],
    [
      "measure shade simple thumb",
      "Measure the whole subject, build values, refine details and plan two final-project thumbnails."
    ],
    [
      "frame thumb measure shade shadow artcrit",
      "Compose and plan; verify perspective and proportions; render light and edges; compare the finished still life with Week 1."
    ]
  ],
  [
    [
      "principles shape structure wheel pen shade space",
      "Study line, shape, form, space, texture, value and color; use one element as the focus of each study."
    ],
    [
      "space shape collage principles",
      "Explore figure-ground, silhouette, reversible black-and-white shapes and cut-paper composition."
    ],
    [
      "principles frame focal thumb",
      "Compare symmetrical, asymmetrical and radial balance; use framing, scale and thumbnails to adjust visual weight."
    ],
    [
      "principles abstract geometry movement",
      "Explore repetition, rhythm, interval, directional changes and geometric pattern."
    ],
    [
      "movement principles frame thumb",
      "Trace implied paths, repeated directional marks, leading lines and changes in cropping."
    ],
    [
      "principles collage harmony thumb",
      "Establish a recurring shape language; introduce differences in scale, color and texture; plan the collage."
    ],
    [
      "focal emphasis principles thumb",
      "Test contrast, placement, scale and isolation; change the focal point in each thumbnail."
    ],
    [
      "frame thumb movement focal",
      "Compare centered, off-center, close and distant views; check visual flow and emphasis at each crop."
    ],
    [
      "abstract harmony temperature leger",
      "Use abstract forms, color temperature, texture, value and contrast to communicate emotion."
    ],
    [
      "rococo formal narrative brain",
      "Analyze visual symbols in historical and personal contexts; invent three meaningful motifs."
    ],
    [
      "formal artcrit principles thumb",
      "Describe and interpret a historical artwork; use design principles to create six varied thumbnails."
    ],
    [
      "thumb principles emphasis movement artcrit",
      "Choose the strongest thumbnail, refine balance and visual hierarchy, then critique the completed design."
    ]
  ],
  [
    [
      "wheel primaries hsv palette",
      "Identify hue, value and saturation; mix primary, secondary and tertiary colors using real pigments."
    ],
    [
      "harmony wheel hsv temperature",
      "Identify complementary and analogous relationships; compare contrast, saturation and harmony."
    ],
    [
      "hsv shade harmony falloff",
      "Separate hue from value; map a monochrome value structure and match it with color mixtures."
    ],
    [
      "temperature hsv harmony trees",
      "Study relative warm and cool colors, saturation and light; construct two contrasting palettes."
    ],
    [
      "primaries palette wheel hsv",
      "Choose pigments, test pairwise mixtures, label ratios and distinguish pigment mixing from screen color."
    ],
    [
      "hsv harmony temperature primaries",
      "Reduce chroma through opposing pigment mixtures and compare neutral scales at similar values."
    ],
    [
      "palette limited primaries harmony",
      "Choose three pigments, test mixtures and apply a restricted palette to a still life."
    ],
    [
      "falloff bounce temperature hsv",
      "Observe local color, illumination, shadow color, warm/cool shifts and compare daylight with indoor light."
    ],
    [
      "bounce falloff shadow temperature",
      "Identify direct light versus reflected color, shadow-family values and the influence of a nearby colored surface."
    ],
    [
      "atmosphere spring trees temperature",
      "Use value, saturation, edge softness and color intensity to distinguish foreground, middle ground and distance."
    ],
    [
      "palette harmony temperature thumb",
      "Plan four color arrangements for one subject; compare mood, value hierarchy and palette constraints."
    ],
    [
      "thumb harmony hsv temperature artcrit",
      "Plan a repeated composition, vary hue and temperature deliberately, preserve values and critique all four results."
    ]
  ],
  [
    [
      "water palette primaries wash3",
      "Compare paper, brushes, water-to-pigment ratios and pigment behavior; label test samples."
    ],
    [
      "wetdry water wash3 spring",
      "Control pressure, brush load and direction; compare tapered lines, large washes and crisp shapes."
    ],
    [
      "wetdry spring wash3 atmosphere",
      "Compare dampness and wash timing; observe wet-in-wet diffusion, sky gradients and blooms."
    ],
    [
      "wetdry iris octopus water",
      "Use dry paper for controlled contours and details; study leaves, line-and-wash edges and precise shapes."
    ],
    [
      "wash3 spring water wetdry",
      "Practice flat, graded and variegated washes; control the bead, moisture and transitions."
    ],
    [
      "glaze dog wash3 spring",
      "Compare transparent layers, drying intervals and value changes; test pigment combinations on scrap paper."
    ],
    [
      "wetdry spring trees iris",
      "Practice dry brush, broken marks, stippling, splattering, blooms and selective texture."
    ],
    [
      "lift mask maskbob water",
      "Lift pigment safely, reserve white with masking, test different papers and avoid damage."
    ],
    [
      "thumb frame atmosphere harmony",
      "Plan value masses, crop the scene, reserve highlights and compare two color studies."
    ],
    [
      "limited dog wash3 glaze",
      "Plan a restricted palette and build a still life from light to dark; observe edges and glazing."
    ],
    [
      "octopus iris pen inkstory",
      "Test waterproof ink and paper compatibility; combine controlled line, wash and texture."
    ],
    [
      "thumb trees spring glaze artcrit",
      "Plan thumbnails, palette and highlights; develop transparent layers and finish with a process critique."
    ]
  ],
  [
    [
      "gesture balance bean",
      "Identify action, weight and simplified torso movement; practice short timed sketches."
    ],
    [
      "balance gesture mannequin bean",
      "Locate the center of gravity and supporting foot; simplify masses and show the line of action."
    ],
    [
      "measure landmark mannequin structure",
      "Measure actual figure proportions, locate bony landmarks and construct the clothed figure from volumes."
    ],
    [
      "bean rib pelvis mannequin",
      "Understand rib cage and pelvis structure, tilt, twist, connections and simplified volume combinations."
    ],
    [
      "mannequin cylinders bones deltoid",
      "Construct limb cylinders, joints, overlaps and shoulder anatomy; compare foreshortened views."
    ],
    [
      "landmark bones rib pelvis",
      "Locate major skeletal landmarks in torso, pelvis and arms; annotate their relationships."
    ],
    [
      "deltoid mannequin gesture rib",
      "Connect muscle masses to skeleton and motion; observe how shoulder and torso anatomy affect silhouette."
    ],
    [
      "head structure measure portrait",
      "Simplify cranium and jaw, rotate facial planes, measure feature placement and compare angles."
    ],
    [
      "eye nose lips ears lipdemo eardemo portrait",
      "Study each of the four facial features, their planes and placement, and shaded forms from different views."
    ],
    [
      "portrait shade head thumb",
      "Plan expressive thumbnails; map facial planes, value relationships and edge control for the self-portrait."
    ],
    [
      "gesture mannequin portrait shade thumb",
      "Plan pose and lighting; integrate figure construction, measured facial proportions and rendering."
    ],
    [
      "head measure portrait shade artcrit",
      "Check likeness and individual proportions, model facial planes, control values and critique the finished portfolio."
    ]
  ],
  [
    [
      "formal egypt ur",
      "Learn description, formal analysis, interpretation and historical context; compare Egyptian and Mesopotamian examples."
    ],
    [
      "greek roman formal",
      "Compare idealized Greek sculpture with Roman portraiture, including proportion, pose, materials and political context."
    ],
    [
      "china maya formal",
      "Compare Chinese landscape traditions and Maya courtly relief using evidence specific to each culture."
    ],
    [
      "byzantine kells formal",
      "Compare Byzantine mosaic and medieval illuminated manuscript: technique, material, iconography and religious function."
    ],
    [
      "pyxis mosque geometry exchange",
      "Study ivory, tile, geometric design and cross-cultural exchange; trace how materials and motifs travel."
    ],
    [
      "renaissance formal onepoint",
      "Analyze Renaissance perspective, humanism and composition; use the formal analysis method to compare a second work."
    ],
    [
      "baroque rococo formal",
      "Compare theatrical lighting, movement and ornament with the visual conventions and patronage of Rococo painting."
    ],
    [
      "romantic realist formal",
      "Compare political and emotional themes, ordinary life and formal differences between the two movements."
    ],
    [
      "monet vangogh formal harmony",
      "Compare Impressionist and Post-Impressionist brushwork, color, composition and modern subject matter."
    ],
    [
      "cubism leger abstract paintpicasso",
      "Compare Cubism and abstract art; identify differences in representation, form and historical context."
    ],
    [
      "copy narrative formal collage",
      "Analyze contemporary approaches to originality, identity and representation; use historical works for comparison."
    ],
    [
      "formal egypt renaissance cubism artcrit",
      "Use visual evidence, compare artists from distinct periods, organize the written argument and critique the inspired work."
    ]
  ],
  [
    [
      "shade shadow simple measure",
      "Block in the natural object, check proportions, develop layered graphite and selective edges."
    ],
    [
      "charcoal shade shadow falloff",
      "Develop broad tonal masses, lifted lights and controlled edges; compare two charcoal treatments."
    ],
    [
      "charcoal shade mixed shadow",
      "Compare graphite and charcoal handling, adhesion, paper texture, value range and mixed-media methods."
    ],
    [
      "line pen simple iris",
      "Practice thick and thin marks, contours and the use of line to describe natural form."
    ],
    [
      "hatch pen line iris",
      "Control spacing, mark direction, cross-hatching, stippling and texture in a small ink illustration."
    ],
    [
      "iris shape measure simple",
      "Observe plant geometry, measure growth patterns and compare angles; label features from life."
    ],
    [
      "iris pen shade measure",
      "Construct leaf and flower proportions, veins, petal overlaps and graphite-to-ink texture transitions."
    ],
    [
      "atmosphere trees spring thumb",
      "Simplify landscape values, plan four thumbnails, and selectively render natural textures."
    ],
    [
      "mixed octopus iris pen",
      "Test compatibility of graphite, charcoal, ink and watercolor; compare the four media samples."
    ],
    [
      "brainDemo inkstory narrative thumb refs",
      "Gather references, build a narrative through objects and composition, and develop three alternative thumbnails."
    ],
    [
      "thumb inkstory octopus harmony portfolio",
      "Set consistent subject, palette and marks; plan three related illustrations and begin production."
    ],
    [
      "portfolio statementGuide artcrit photo",
      "Refine visual coherence, complete all pieces, document the work and write a short series statement."
    ]
  ],
  [
    [
      "style artcrit brain",
      "Review earlier works, identify recurring interests and choices, and turn critique into artistic goals."
    ],
    [
      "copy formal refs inkstory",
      "Analyze an artist’s techniques and decisions; gather ethical references and make a clearly labeled study."
    ],
    [
      "brain mindmap brainDemo thumb",
      "Generate concepts through word association, mind maps and thumbnails; narrow to three viable ideas."
    ],
    [
      "refs brainDemo thumb mindmap",
      "Collect and credit visual references, organize the board, and produce six alternate compositions."
    ],
    [
      "narrative inkstory rococo formal",
      "Connect symbolic objects, context, personal meaning and visual storytelling; plan original imagery."
    ],
    [
      "portfolio thumb harmony statementGuide",
      "Define the common theme and constraints of a collection; plan six to eight pieces with variety."
    ],
    [
      "brainDemo thumb inkstory artcrit",
      "Move from thumbnails into production, record iterations, and assess progress without abandoning the central concept."
    ],
    [
      "limited inkstory portfolio artcrit",
      "Develop more work in parallel, review the collection as a whole and revise earlier pieces."
    ],
    [
      "artcrit critique formal portfolio",
      "Describe, analyze, interpret and evaluate the series; identify and carry out two concrete revisions."
    ],
    [
      "statement statementGuide statementTips artcrit",
      "Write about ideas, methods and intention; distinguish artist statement from a factual biography; edit for clarity."
    ],
    [
      "photo portfolio mistakes statementGuide",
      "Photograph or scan work, choose and sequence pieces, record title, medium, dimensions and date."
    ],
    [
      "portfolio mistakes photo statementGuide artcrit",
      "Select and document six to eight pieces, finalize the statement, assemble the presentation and identify next learning goals."
    ]
  ]
];
for(let ci=0;ci<courses.length;ci++){
 const c=courses[ci];
 for(let wi=0;wi<c.weeks.length;wi++){
  const w=c.weeks[wi],[keys,coverage]=assignmentViewingPlan[ci][wi];
  w.videoResources=keys.split(" ").map(k=>"video_"+k);
  w.reflectionVideos=[...new Set([...w.videoResources,"video_artcrit"])];
  w.resource=w.videoResources[0];
  w.videoCoverage=coverage;
 }
}

// Extra anatomy coverage and a direct creator link for perspective.
resources.video_onepoint[1]="https://www.youtube.com/watch?v=vJYBMr5MKoo";
Object.assign(resources,{
 video_pelvisangle:["Proko — How to Draw the Pelvis from Any Angle","https://www.proko.com/course-lesson/how-to-draw-the-pelvis-from-any-angle","Video lesson"],
 video_legbones:["Proko — How to Draw Legs: Bone Anatomy for Artists","https://www.proko.com/course-lesson/how-to-draw-legs-bone-anatomy-for-artists","Video lesson"],
 video_quads:["Proko — How to Draw Legs: The Quad Muscles","https://www.youtube.com/watch?v=BnTuNJp6-8E","Video lesson"],
 video_abs:["Proko — How to Draw Abs: Form and Motion","https://www.proko.com/course-lesson/how-to-draw-abs-form-and-motion/","Video lesson"]
});
for(const [wi,keys] of [[3,["pelvisangle"]],[4,["legbones","quads"]],[5,["legbones","pelvisangle"]],[6,["quads","abs"]]]){
 const w=courses[4].weeks[wi];w.videoResources.push(...keys.map(k=>"video_"+k));w.reflectionVideos=[...new Set([...w.videoResources,"video_artcrit"])];
}

Object.assign(resources,{
 video_textures:["Alphonso Dunn — Pen and Ink Drawing Tutorials: How to Create Realistic Textures","https://www.youtube.com/watch?v=smAJFoedfvE","Video lesson"],
 video_mixchart:["Jackie Hernandez — How to Mix Any Color from a Limited Watercolor Palette","https://www.youtube.com/watch?v=sg0ynNwSd7o","Video lesson"],
 video_ai:["The Art Assignment / Smarthistory — The Case for Ai Weiwei","https://smarthistory.org/case-for-ai-weiwei/","Video lesson"],
 video_sunflower:["Tate / Smarthistory — Ai Weiwei, Sunflower Seeds","https://smarthistory.org/ai-weiwei-kui-hua-zi-sunflower-seeds/","Video lesson"],
 video_mona:["Tate / Smarthistory — Mona Hatoum: Nothing Is a Finished Project","https://smarthistory.org/mona-hatoum-nothing-is-a-finished-project/","Video lesson"],
 video_exhibit:["Art Prof — How to Start Exhibiting Your Art","https://artprof.org/pro-development/business-selling/how-to-start-exhibiting-your-art/","Video lesson"],
 video_rembrandt:["Smarthistory — Rembrandt, Aristotle with a Bust of Homer","https://smarthistory.org/rembrandt-aristotle-homer/","Video lesson"]
});
for(const [ci,wi,keys] of [[0,0,["textures"]],[0,5,["textures"]],[2,0,["mixchart"]],[2,4,["mixchart"]],[2,5,["mixchart"]],[2,6,["mixchart"]],[5,10,["ai","sunflower"]],[5,11,["rembrandt"]],[6,4,["textures"]],[7,1,["ai"]],[7,7,["mona"]],[7,9,["exhibit"]]]){
 const w=courses[ci].weeks[wi];w.videoResources.push(...keys.map(k=>"video_"+k));w.reflectionVideos=[...new Set([...w.videoResources,"video_artcrit"])];
}

// Guided studio instructions: steps, deliverables, self-check and reflection prompt.
const guidedAssignmentsPart1=[
  [
    [
      "Choose three simple objects, such as a mug, key and fruit. Use graphite or ink on two sheets.|Make a pressure ladder from faint to dark; try slow, fast, straight and curved lines.|Draw each object from observation without shading. Use light searching lines, then reinforce selected contours.|Make five labeled texture swatches using parallel hatching, cross-hatching and stippling. Arrange the objects and finish a small drawing with light, medium and heavy lines.",
      "Pressure and texture sheets; three contour studies; one finished still life.",
      "Can the viewer tell which objects overlap? Are the textures distinct without relying on outlines?",
      "Where did changing line weight make depth or emphasis clearer?"
    ],
    [
      "Gather ten household objects with recognizable geometric forms.|Draw at least one sphere, cube, cylinder and cone, including hidden construction lines and center axes.|Reduce each object to two or more simple solids; sketch the volumes before adding its contour.|Check ellipses, orientation and overlaps; lightly correct the construction without erasing all evidence of it.",
      "Four basic forms and ten constructed objects.",
      "Do the forms look solid rather than flat? Do ellipses and axes agree?",
      "Which object was hardest to simplify, and why?"
    ],
    [
      "Arrange three objects at different heights and keep your viewing position fixed.|Choose one object's height as a measuring unit. Compare all other heights, widths and gaps to that unit.|Block in the outer envelope; check slopes and alignments with a pencil held at arm's length.|Refine contours only after checking three relationships. Mark or note the corrections on the study.",
      "One measured still life with three recorded checks or corrections.",
      "Are the sizes and placements consistent with your view?",
      "Which measurement exposed the biggest error?"
    ],
    [
      "Draw nine equal boxes and shade from untouched paper to your darkest usable graphite.|Place a cube, cylinder and sphere under one lamp, or use clear reference images.|Outline each form lightly, identify the light and shadow masses, and build values in layers.|Compare transitions: flat planes on the cube, gradual turns on the curved forms. Keep highlights clean.",
      "Nine-step labeled scale and three shaded forms.",
      "Are the steps distinguishable? Do the forms read in grayscale at arm's length?",
      "Which value transition was hardest to control?"
    ],
    [
      "Set up three simple forms under one lamp and turn off competing lights where practical.|Sketch each form and its cast shadow. Mark the direction of the light.|Group the shadow values before adding halftones, core shadow and reflected light.|Add labels with arrows for direct light, core shadow, reflected light and cast shadow; compare them with the setup.",
      "Three studies with lighting labels.",
      "Do cast shadows follow one light direction? Is reflected light still part of the shadow family?",
      "What changed when you grouped shadows before shading?"
    ],
    [
      "Gather safe samples or clear photos of glass, wood, fabric, metal and a natural object.|Make five small drawings with a common light direction. Identify each material's brightest and darkest areas.|Use mark direction to suggest grain or folds, and vary hard, soft and lost edges to describe reflections and form.|Compare the five studies; adjust only the marks necessary to distinguish materials.",
      "Five labeled surface studies.",
      "Can each material be recognized without its label? Do edge changes support its form?",
      "Which edge or mark best described a material?"
    ],
    [
      "Draw a horizon line and one vanishing point. Use a ruler to construct a room with a door, window and furniture.|On a second sheet place two vanishing points far apart. Draw boxes or simple buildings at different heights and distances.|Keep verticals vertical and align receding parallel edges to the correct vanishing point.|Leave some construction lines visible and check both drawings before adding details.",
      "One one-point interior and one two-point box/building study.",
      "Are receding edges consistent? Do objects share the same eye level?",
      "Which perspective error did your construction lines reveal?"
    ],
    [
      "Choose a complex object such as a shoe, chair or mechanical tool.|Make two quick silhouettes to determine the outer envelope and orientation.|Build the object from overlapping solids, adding axes, cross-contours and major plane changes.|Refine the visible contour without concealing the underlying construction. Compare with the reference.",
      "One developed construction drawing plus two preliminary silhouettes.",
      "Do overlaps and axes make the object understandable in three dimensions?",
      "Which simplified form helped you understand the object?"
    ],
    [
      "Choose a chair or plant with clear gaps between parts.|Frame the subject and draw only the surrounding negative shapes first. Compare their widths and angles.|On another sheet draw the same view using ordinary object contours.|Compare proportions, gaps and silhouettes, and annotate two differences between the methods.",
      "Two drawings of the same subject with comparison notes.",
      "Are the spaces between parts convincing? Is the silhouette accurate?",
      "How did drawing empty space change your observation?"
    ],
    [
      "Arrange three to five objects in three distinct still-life layouts.|Sketch two small thumbnails per layout, changing viewpoint or crop. Use only three values.|Identify the focal point, largest value mass and direction of movement in each thumbnail.|Select one of the six and write two reasons for choosing it over the others.",
      "Six thumbnails labeled by arrangement, with one selected.",
      "Is there a clear hierarchy? Are distracting tangencies and awkward gaps minimized?",
      "What compositional change improved the strongest thumbnail?"
    ],
    [
      "Choose a moderately complex object or still life and work from one fixed viewpoint.|Block in the whole drawing and check measurements before developing values.|Build the largest light and dark masses, then refine a few edges and details. Take a short break to compare the whole.|Make two additional quick sketches exploring the subject or layout for next week's final.",
      "One sustained drawing and two final-project sketches.",
      "Does the drawing remain coherent from a distance? Are details subordinate to the whole?",
      "Where did stepping back help you correct the drawing?"
    ],
    [
      "Review the earlier thumbnails and choose a still-life arrangement with one clear light source.|Block in proportion and perspective, then establish the large value groups before details.|Refine edge quality, textures and line weight around the focal point. Photograph or save your preliminary work.|Compare the final with Week 1 and write a 150-word critique naming specific improvements and remaining challenges.",
      "Finished still life, saved thumbnails and a 150-word comparison.",
      "Are proportion, perspective, lighting and composition working together?",
      "Which technique improved most since Week 1, and what will you practice next?"
    ]
  ],
  [
    [
      "Divide a sheet into seven equal rectangles and label them line, shape, form, space, texture, value and color.|Create a small abstract or representational study in each rectangle, deliberately emphasizing the named element.|Keep other elements simple so the intended focus is apparent. Compare the seven results side by side.",
      "Seven labeled studies.",
      "Can each study's dominant element be identified?",
      "Which element communicated your idea most effectively?"
    ],
    [
      "Cut several simple shapes from black and white paper.|Create four small layouts using different ratios of figure to ground; vary spacing and overlap.|Reverse black and white in each layout, either by cutting a matching arrangement or drawing the reversal.|Compare the results and identify one ambiguous figure-ground relationship.",
      "Four arrangements and their reversals.",
      "Are positive and negative shapes both intentional?",
      "Which reversal changed the image most?"
    ],
    [
      "Make three equal composition frames.|Create one symmetrical layout, one asymmetrical layout balanced by visual weight, and one radial layout around a center.|Use similar shapes throughout so the balance principle is the main variable; adjust size, placement and contrast.",
      "Three labeled compositions.",
      "Does each layout demonstrate its intended kind of balance?",
      "What made the asymmetrical arrangement feel balanced?"
    ],
    [
      "Choose a simple repeated motif such as a leaf, circle or angular shape.|Make a regular pattern first, then vary the spacing, size or direction in a planned sequence.|Develop the variation into one finished pattern, using a consistent motif and a readable rhythm.",
      "One regular trial and one developed pattern.",
      "Is repetition clear without becoming monotonous?",
      "Where does the rhythm change, and how does that affect the viewer?"
    ],
    [
      "Choose a theme and draw two equal frames.|Plan one composition with a sweeping path and one with a zigzag, circular or other contrasting path.|Use directional shapes, repeated marks and contrast to guide the eye; trace each intended path with a small diagram.",
      "Two compositions with visual-flow diagrams.",
      "Does each composition guide the eye in a different way?",
      "Where did your eye actually move compared with your plan?"
    ],
    [
      "Select a small collection of paper colors, textures and repeated shapes.|Make a collage with one unifying feature, such as a restricted palette or repeated motif.|Introduce deliberate variations in scale, orientation and texture without losing the shared visual language.|Rearrange pieces before gluing; choose the most coherent arrangement.",
      "One completed collage.",
      "Does the image feel unified while still offering visual interest?",
      "Which variation improved the composition without breaking unity?"
    ],
    [
      "Choose one subject and sketch it in three identical frames.|Change the focal point in each version using scale, value contrast, isolation or placement.|Keep supporting elements quieter and circle the intended focal point on a separate planning sketch.",
      "Three thumbnails with different focal points.",
      "Does the eye go first to a different area in each thumbnail?",
      "Which method created the clearest emphasis?"
    ],
    [
      "Choose one still life or reference image and draw six small frames.|Explore a close crop, a distant crop, a centered crop, an off-center crop and two additional alternatives.|Compare the negative spaces, edges cut by the frame, and focal points. Select the most effective crop.",
      "Six cropping studies and one preferred version.",
      "Do the crops change the feeling or meaning of the subject?",
      "Which crop created the most compelling visual tension?"
    ],
    [
      "Choose one emotion and list three visual qualities that might convey it.|Make three quick experiments using nonrepresentational shapes, textures and value or color relationships.|Develop the strongest experiment into a finished abstract image without using literal symbols or words.",
      "Three experiments and one finished abstract image.",
      "Do color, texture and shape reinforce the intended mood?",
      "Which visual decision communicated the emotion most strongly?"
    ],
    [
      "Choose three symbols connected to your own experience and note what each means to you.|Sketch alternative ways to combine them, considering scale, placement and visual relationships.|Create a finished image incorporating all three. Write a brief explanation of each symbol and its role.",
      "One symbolic artwork and three short explanations.",
      "Are the symbols integrated into the composition rather than merely placed together?",
      "How did context alter the meaning of one symbol?"
    ],
    [
      "Select a historical artwork from an assigned resource and record artist, title, date and source.|Describe what you see, analyze its formal organization, interpret its meaning and evaluate its effectiveness separately.|Create six original thumbnails inspired by its design, each emphasizing a different principle; label the principles.",
      "One written analysis and six labeled thumbnails.",
      "Does the analysis cite visual evidence? Are the thumbnails distinct?",
      "Which principle from the original was most useful in your own designs?"
    ],
    [
      "Review Week 11's thumbnails and choose the strongest; note why it works.|Develop a larger version using an appropriate medium. Establish balance, focal point and unity before refining details.|Compare the final with the thumbnail, revise weak areas, and write a short critique of your choices.",
      "Six original thumbnails, one finished design and written critique.",
      "Is the design deliberate, readable and coherent?",
      "Which revision most improved the final design?"
    ]
  ],
  [
    [
      "Draw a circle divided into twelve equal segments and choose three primary pigments.|Mix secondary colors from two primaries, then mix neighboring primary and secondary colors for the six intermediate hues.|Paint and label every segment. Note pigment names and any unexpectedly dull mixtures.",
      "One labeled twelve-hue pigment wheel.",
      "Are the primary, secondary and tertiary mixtures in the correct sequence?",
      "Which pigment mixture behaved differently than expected?"
    ],
    [
      "Choose a simple subject and make two identical small sketches.|Select two opposite hues for a complementary palette; mix variations in value and saturation.|Choose neighboring hues for an analogous palette and paint the second study with the same composition.|Compare harmony, contrast and focal point without changing the underlying drawing.",
      "Two labeled color studies.",
      "Is each palette recognizably complementary or analogous?",
      "How did the palette change the mood of the same subject?"
    ],
    [
      "Choose a simple object under clear lighting and sketch it twice.|Paint the first study using only a neutral value range; separate light and shadow masses.|Mix colors for the second study to match the original lightness values as closely as possible.|Compare both in grayscale or by squinting and adjust any value mismatch.",
      "One monochrome study and one matching color study.",
      "Does the value structure remain readable even when hue changes?",
      "Which colors were most difficult to match in value?"
    ],
    [
      "Sketch one object twice using the same lighting and composition.|Build a predominantly warm palette for the first and a predominantly cool palette for the second.|Include a few contrasting temperature accents and keep values comparable.|Label the pigments and compare the emotional and spatial effects.",
      "Two labeled temperature studies.",
      "Is temperature dominance clear without sacrificing form?",
      "Which warm/cool contrast made the biggest difference?"
    ],
    [
      "List the main pigments in your palette and label the same pigments across the top and left side of a grid.|Fill the diagonal with unmixed pigment and the other cells with two-pigment mixtures; vary ratio on opposite sides if useful.|Use consistent water or white-paint amounts, and label pigment names and approximate ratios.|Identify mixtures you would use for bright colors, earth tones and neutrals.",
      "One complete labeled mixing chart.",
      "Are mixtures systematic and easy to reproduce?",
      "Which two pigments produced your most useful unexpected mixture?"
    ],
    [
      "Choose three complementary pigment pairs, such as red/green, blue/orange and yellow/violet.|For each pair begin with a saturated color and add small amounts of its opposite in a sequence of swatches.|Adjust water or white to compare chroma at similar lightness; avoid relying on black.|Label the pair and ratios; select the closest neutral in each scale.",
      "Three labeled saturation-to-neutral scales.",
      "Do swatches move gradually toward lower chroma?",
      "Which pair produced the most convincing neutral?"
    ],
    [
      "Choose three pigments plus paper white or white paint; make a short mixing test first.|Arrange two or three objects and sketch the main shapes and values.|Paint the still life using only the selected pigments, mixing both vivid and muted colors.|Record the palette and compare the finished colors with the objects.",
      "One limited-palette still life and pigment swatches.",
      "Does the painting remain coherent despite the restricted palette?",
      "What did the limited palette help you discover about mixing?"
    ],
    [
      "Place one object in a consistent position and make two comparable sketches.|Observe it in daylight and paint the main light and shadow colors.|Repeat under warm indoor light, keeping viewpoint and local object color constant where possible.|Compare hue shifts, shadow temperatures and values; note the lighting conditions.",
      "Two labeled lighting studies.",
      "Are the lighting differences visible while the object remains identifiable?",
      "How did the light source alter the apparent local color?"
    ],
    [
      "Set a white object beside a saturated colored object under one lamp.|Identify where the colored surface reflects light onto the white object, especially within the shadow family.|Paint the white object using observed reflected hues, keeping direct light brighter.|Compare with a small study or observation made after moving the colored object away.",
      "One reflected-light painting and comparison notes.",
      "Is bounced color visible without flattening the shadow structure?",
      "Where was reflected color strongest and why?"
    ],
    [
      "Choose a landscape with foreground, middle ground and background.|Plan a three-value thumbnail and mix separate palette groups for the depth zones.|Paint distant forms with observed reductions in contrast and saturation; adjust edge softness where appropriate.|Add foreground detail selectively and compare the overall sense of depth.",
      "One landscape and a depth-planning thumbnail.",
      "Are the three depth zones distinguishable without rigid color formulas?",
      "Which value or saturation change created the strongest depth?"
    ],
    [
      "Choose one subject and repeat the same composition four times in small frames.|Plan four distinct palettes, for example warm, cool, complementary and limited or analogous.|Make small painted studies while preserving the value structure. Label each palette.|Compare mood and harmony; choose which relationships to develop next week.",
      "Four labeled palette studies.",
      "Are the palettes visibly different while the subject remains consistent?",
      "Which palette best serves your intended mood?"
    ],
    [
      "Review the four palette studies and choose a common composition for the final series.|Prepare four comparable surfaces and mix the intended palettes before painting.|Complete each painting with consistent subject and value structure while varying hue, chroma and temperature.|Display them together and write a comparative reflection on the visual effects and your choices.",
      "Four completed paintings and a comparative reflection.",
      "Do color decisions, rather than composition changes, distinguish the series?",
      "Which palette was most successful and what evidence supports that judgment?"
    ]
  ],
  [
    [
      "Gather available watercolor papers, brushes and pigments; label materials on a test sheet.|Test dry and wet paper, thin and thick paint, and several brush sizes or shapes.|Observe absorption, granulation, staining and drying behavior; annotate differences after drying.",
      "One labeled materials test sheet.",
      "Are the tests controlled enough to compare materials?",
      "Which paper and brush combination worked best for your intended marks?"
    ],
    [
      "Practice thin-to-thick tapered lines using pressure changes.|Make broad washes with a loaded brush, then compare drier marks and smaller controlled shapes.|Repeat with different brush angles and water loads; label successful combinations.",
      "One brush-control sheet showing tapered strokes, washes and shapes.",
      "Are marks intentional and repeatable?",
      "Which change in pressure or water load improved control?"
    ],
    [
      "Divide paper into three small sky panels and prepare the same pigment mixture.|Wet each panel to a different moisture level: glossy wet, evenly damp and nearly dry.|Apply the same colors and observe diffusion, soft edges and blooms; let the panels dry flat.",
      "Three labeled sky studies.",
      "Are the moisture conditions and resulting effects distinguishable?",
      "At which moisture level did you get the desired sky transition?"
    ],
    [
      "Choose a leaf and a simple building detail from life or a clear reference.|Sketch both lightly on dry paper and plan reserved highlights.|Apply controlled watercolor shapes to dry paper, allowing adjacent areas to dry before adding crisp details.|Compare edges and adjust only where needed.",
      "Two wet-on-dry studies.",
      "Are important edges crisp, controlled and appropriate to the subject?",
      "Where did waiting for a wash to dry improve the result?"
    ],
    [
      "Prepare three equal areas on watercolor paper and mix enough paint before beginning.|Make a flat wash with overlapping strokes, a graded wash by gradually diluting the pigment, and a variegated wash by introducing a second color.|Keep a wet bead where appropriate, then allow all samples to dry and annotate streaks, blooms or successful transitions.",
      "Three labeled wash samples.",
      "Are the flat, graded and variegated effects clearly distinct?",
      "What caused the most noticeable unevenness?"
    ],
    [
      "Sketch a simple tonal subject and paint a light first layer.|Allow it to dry completely, then add middle and dark transparent layers while preserving lighter passages.|On scrap paper test six pairs of transparent glazes, noting pigment order and dry results.",
      "One three-layer tonal study and six labeled glazing tests.",
      "Do the underlying colors remain visible and values deepen without muddiness?",
      "Which glaze combination produced the clearest color change?"
    ],
    [
      "Divide a sheet into texture swatches and prepare several moisture levels.|Try dry brush across paper texture, stippling, splattering and intentional blooms.|Repeat selected marks with different water loads and pigment concentration; label the technique and a possible subject application.",
      "One labeled texture sampler.",
      "Are textures distinct and controllable rather than accidental?",
      "Which texture would you use for a natural surface and why?"
    ],
    [
      "On scrap paper test lifting damp and dried pigment with a clean brush or cloth.|Apply masking fluid according to product instructions to dry paper; allow it to dry before painting, and remove only after the wash dries.|Paint a simple highlighted object using reserved paper, lifting or masking where appropriate; avoid damaging the surface.",
      "Lifting/masking tests and one highlighted object study.",
      "Are highlights clean and the paper surface intact?",
      "Which highlight-preservation method suited your pigment and paper best?"
    ],
    [
      "Choose an observational painting subject and sketch three alternative crops.|Simplify each thumbnail into large light, middle and dark shapes; mark reserved whites.|Select a composition and make two small color studies with different palette or lighting choices.",
      "Three value thumbnails and two color studies.",
      "Do the thumbnails clarify focal point and highlight placement?",
      "Which composition is strongest before color is added?"
    ],
    [
      "Arrange a small still life and choose a limited pigment palette.|Make a value sketch, reserve highlights and paint the lightest washes first.|Let layers dry before glazing middle and dark values; refine edges and details selectively.",
      "One layered still life plus planning sketch.",
      "Do layers build form while preserving transparency and light?",
      "Which layer made the biggest improvement in depth?"
    ],
    [
      "Test waterproof ink on scrap paper; let it dry and brush water over it to confirm compatibility.|Sketch a subject, then use pen lines selectively to describe contours and texture.|Add watercolor washes while preserving important highlights and line clarity.|Make a preliminary sketch for the final painting, using the successful combination.",
      "One ink-and-watercolor study and final-project sketch.",
      "Does ink support the washes rather than overwhelm them?",
      "Where did the two media work especially well together?"
    ],
    [
      "Choose a subject from life and review last week's sketch or earlier thumbnails.|Plan the composition, reserve highlights and test your palette on scrap paper.|Build transparent washes from light to dark, using controlled wet/dry techniques and selective detail.|Save sketches and color studies, and write a short process reflection identifying one successful and one difficult technique.",
      "One finished watercolor, preparatory studies and process reflection.",
      "Are composition, values, edges and transparency intentional?",
      "Which technique developed most during this course?"
    ]
  ]
];

const guidedAssignmentsPart2=[
  [
    [
      "Choose fifteen pose references, preferably clothed figures or a drawing session.|Set a timer for ten 30–60 second poses. Capture the line of action and main masses rather than outlines.|Draw five more poses for two minutes each, adding weight, torso tilt and simplified limbs.",
      "Fifteen timed gesture drawings.",
      "Does each pose communicate movement and weight?",
      "Which gesture captured the action most clearly?"
    ],
    [
      "Select six standing references showing different weight distributions.|Find the supporting foot, center of gravity and tilt of the shoulders and hips.|Draw the gestures and simplified torso masses; mark the weight-bearing foot and line of action on each.",
      "Six annotated standing poses.",
      "Does each figure appear stable or intentionally off balance?",
      "How did the supporting foot influence the pose?"
    ],
    [
      "Choose three clothed figure references with different body types or poses.|Measure each figure's head height, overall height, shoulder width and major joint positions; use the actual reference rather than a fixed ideal.|Block in the figures from simple volumes, then correct proportions before adding clothing details.",
      "Three measured figure drawings with landmarks.",
      "Are individual proportions consistent with the references?",
      "Which landmark helped you correct a proportion error?"
    ],
    [
      "Select eight reference poses with varied torso bends and rotations.|Simplify the rib cage and pelvis into two volumes; mark their centerlines and tilt.|Connect the volumes with a flexible spine or gesture line, then compare the amount of twist and compression.",
      "Eight rib cage and pelvis studies.",
      "Do the two masses show believable tilt and connection?",
      "Which pose made the relationship between the volumes clearest?"
    ],
    [
      "Choose six limb references, including arms and legs at different angles.|Mark the major joints and bone directions before adding simple cylinders or tapered forms.|Check foreshortening and overlaps; lightly add the main muscle masses without drawing every detail.",
      "Six limb construction studies.",
      "Are joints placed convincingly and cylinder axes consistent?",
      "Where did foreshortening challenge your construction?"
    ],
    [
      "Use a reliable anatomy reference to sketch a simplified full skeleton.|Establish skull, rib cage, pelvis, spine and the major long bones and joints.|Label visible bony landmarks such as clavicles, elbows, iliac crests, knees and ankles; check their relative positions.",
      "One annotated simplified skeleton.",
      "Are the major bones and landmarks positioned accurately?",
      "Which skeletal landmark is most useful in your figure drawing?"
    ],
    [
      "Select four poses that clearly show different muscle actions.|Sketch the underlying bones and joint positions first, then add large muscle masses.|Annotate the major visible muscle groups and indicate how movement affects their form; verify names against an anatomy resource.",
      "Four annotated anatomy studies.",
      "Do muscle masses follow the skeleton and action rather than appear as isolated shapes?",
      "Which muscle group changed most noticeably between poses?"
    ],
    [
      "Choose six head references including front, profile, three-quarter, upward and downward views.|Construct a cranium and jaw with centerline, brow line and facial planes.|Place features lightly according to the head's rotation; compare proportions and correct before rendering.",
      "Six constructed heads.",
      "Do facial guidelines turn consistently around the head?",
      "Which viewpoint was hardest to construct?"
    ],
    [
      "Gather references of eyes, noses, mouths and ears from front, three-quarter and side views.|Construct each feature as a simple volume before adding contours.|Draw three views of each feature; use a consistent light direction and shade the planes.",
      "Twelve facial-feature studies: three views of each of four features.",
      "Do features appear three-dimensional and anatomically plausible?",
      "Which feature improved most when you simplified its planes?"
    ],
    [
      "Choose a mirror or self-portrait reference with clear lighting.|Make three small thumbnails varying crop, expression or value emphasis.|Choose one and construct the head, establish large value masses and refine facial features and edges selectively.",
      "Three thumbnails and one focused self-portrait.",
      "Is the expression readable and the likeness supported by proportion and value?",
      "Which value or edge decision contributed most to the expression?"
    ],
    [
      "Choose a clothed figure reference and a self-portrait setup.|Plan pose, crop and lighting with quick thumbnails. Establish the figure gesture and head construction.|Develop both drawings from large masses to details; reserve time to check proportions and edges.",
      "One finished figure study and one self-portrait.",
      "Do gesture, proportion and value work together in both pieces?",
      "How did your figure and portrait drawing processes differ?"
    ],
    [
      "Choose a consenting sitter or a suitable reference of another person.|Make a measured block-in, then establish the light and shadow groups before refining features.|Compare likeness with the reference and adjust proportions, values and edges; present this portrait with the previous figure and self-portrait.",
      "One finished portrait and a three-piece presentation with reflection.",
      "Does the portrait convey individual characteristics rather than a generic face?",
      "What did you learn about likeness across the three works?"
    ]
  ],
  [
    [
      "Select an Egyptian or Mesopotamian artwork from a reliable museum or assigned source.|Record its title, date, material, origin and source; describe observable features before interpreting them.|Write about its function, audience or cultural context using evidence and distinguish documented facts from your interpretation.",
      "A roughly 200-word analysis with source credit.",
      "Does the analysis connect visual evidence to historical context?",
      "Which observation changed your initial interpretation?"
    ],
    [
      "Choose one Greek sculpture and one Roman portrait from reliable sources.|Record title, date, material and source for both images; compare pose, proportions, expression and surface treatment.|Explain how cultural ideals, patronage or political purpose may account for differences, citing evidence.",
      "Two credited images and a written comparison.",
      "Are similarities and differences specific and supported?",
      "Which visual choice most clearly communicates cultural purpose?"
    ],
    [
      "Select two works from distinct Asian and Indigenous American traditions.|Identify each work's specific culture, date, materials and documented function rather than treating either tradition as uniform.|Compare formal qualities and context; avoid assuming that similar motifs have identical meanings.",
      "Two credited works and a written comparison.",
      "Are interpretations grounded in each work's own cultural context?",
      "What assumption did your research help you reconsider?"
    ],
    [
      "Choose a Byzantine mosaic or medieval illuminated manuscript from the assigned resources.|Make a small analytical sketch showing composition, ornament or iconography; label key features.|Research the work's material, religious or political function and intended setting; write a brief contextual explanation.",
      "One annotated sketch and contextual analysis with source credit.",
      "Does the sketch clarify how the work communicates meaning?",
      "How did the material or setting influence the artwork?"
    ],
    [
      "Choose a specific Islamic artwork or architectural feature from a reliable source.|Describe its material, ornament, geometry or calligraphy and document its date and region.|Trace one documented historical connection through trade, patronage, technology or cross-cultural influence.",
      "One visual analysis and a sourced historical connection.",
      "Is the connection supported rather than inferred from resemblance alone?",
      "How does the object's material reveal its historical context?"
    ],
    [
      "Select two Renaissance works and record their artist, title, date and sources.|Compare composition, subject, patronage and treatment of space.|For one work, draw a diagram of its horizon, orthogonals and vanishing point or explain a different spatial method if applicable.",
      "Two-work comparison and one perspective diagram.",
      "Does your diagram explain the actual spatial organization?",
      "How did perspective influence the viewer's experience?"
    ],
    [
      "Choose one Baroque work with strong lighting and one Rococo composition.|Sketch the major light and dark masses in the Baroque work; identify movement and focal point.|Compare the Rococo work's palette, ornament, composition and documented social context.",
      "One lighting diagram and written comparison with sources.",
      "Does the comparison distinguish formal differences from historical interpretation?",
      "Which use of light or ornament most shaped the mood?"
    ],
    [
      "Select one Romantic and one Realist work; record their sources and historical context.|Compare subject matter, emotional tone, composition and the artists' treatment of ordinary life or nature.|Make a small original study borrowing a formal approach from one work; label the inspiration.",
      "Written comparison and one inspired study.",
      "Is the connection between your study and the historical work clear?",
      "Which artistic approach changed how you depicted your subject?"
    ],
    [
      "Choose an Impressionist work and a Post-Impressionist work.|Compare brush marks, color relationships, light, composition and historical context.|Make a small painting study applying one observed color or brushwork technique without claiming it as an original historical work.",
      "Two-work comparison and one painted study.",
      "Are differences in brushwork and color supported by observations?",
      "Which technique was most challenging to translate into practice?"
    ],
    [
      "Choose two distinct modern art movements and one representative work from each.|Research the movements' historical contexts and stated aims; compare shape, color, space and representation.|Explain at least two formal differences and connect them to the artists' contexts, with source credits.",
      "Written comparison of two movements and two credited examples.",
      "Are the movements distinguished accurately and not treated as a single style?",
      "Which modern artistic decision challenged your expectations?"
    ],
    [
      "Choose a contemporary artwork from a credible artist, museum or exhibition source.|Describe its medium, installation or display context and the issues it addresses; distinguish interpretation from documented intent.|Select three artists from separate historical periods for next week's comparison and record potential sources.",
      "One contemporary analysis and a three-artist research shortlist.",
      "Does your analysis account for context, audience and medium?",
      "How did the contemporary work change your understanding of visual culture?"
    ],
    [
      "Review the three artists selected last week and gather reliable sources for each.|Develop a comparative thesis and organize evidence by theme or formal quality rather than writing three unrelated biographies.|Write 500–700 words with citations, then create an original artwork inspired by one formal or conceptual approach; explain the connection.",
      "A cited 500–700 word comparison, original artwork and explanation.",
      "Is the thesis supported by visual and historical evidence?",
      "Which historical approach most influenced your original work?"
    ]
  ],
  [
    [
      "Select a natural object with interesting form and texture and place it under consistent light.|Make a measured block-in, group the large values, and build graphite layers gradually.|Refine edges and texture only where they support form; preserve clean highlights and compare against the subject.",
      "One sustained graphite study.",
      "Does texture support the form rather than flatten it?",
      "Which layering technique improved the value range?"
    ],
    [
      "Choose a simple subject and prepare two sheets suitable for charcoal.|Use broad charcoal masses and lift highlights with an appropriate eraser.|Create one study with predominantly soft edges and another emphasizing selected hard edges; compare the results.",
      "Two tonal charcoal studies.",
      "Do both studies show form while demonstrating distinct edge treatments?",
      "Which edge approach best conveyed the subject?"
    ],
    [
      "Test graphite and charcoal separately and together on scrap paper; vary pressure and layering order.|Note adhesion, smudging, value range and how the paper responds to erasing.|Choose the most successful combination and complete a tonal drawing using both materials.",
      "One mixed-media test sheet and one finished tonal drawing.",
      "Are the materials integrated without unwanted smudging or loss of contrast?",
      "Which layering order worked best?"
    ],
    [
      "Prepare a line-weight chart using your pen or several nib sizes.|Choose three natural objects and sketch their main contours lightly before inking.|Use heavier marks for selected overlaps or emphasis and lighter marks for delicate or receding details.",
      "One line-weight chart and three ink drawings.",
      "Does line variation communicate depth and structure?",
      "Where did a lighter line improve the drawing?"
    ],
    [
      "Make eight labeled ink texture swatches using combinations of parallel lines, cross-hatching, stippling and varied marks.|Choose a small subject and plan the light and shadow masses before adding ink.|Use the direction and density of marks to develop texture and volume, reserving highlights.",
      "Eight texture swatches and one small finished ink illustration.",
      "Do marks follow the form and produce a coherent value hierarchy?",
      "Which texture technique gave the most convincing surface?"
    ],
    [
      "Choose one plant you can observe closely and safely.|Draw it from three angles, beginning with its overall growth pattern and major proportions.|Label visible structures such as stem, leaf arrangement, veins and petals where present; avoid inventing hidden details.",
      "Three observational plant drawings with labels.",
      "Are the growth patterns and structures consistent across views?",
      "Which angle revealed a structure you previously missed?"
    ],
    [
      "Select one leaf and one flower, ideally from life.|Measure their silhouettes and sketch veins, petal arrangements and overlapping forms.|Develop graphite value and selectively add ink for structural detail; test line weight on scrap paper first.",
      "One detailed leaf study and one detailed flower study.",
      "Do veins, overlaps and shading describe the plant convincingly?",
      "How did the choice of graphite versus ink affect the detail?"
    ],
    [
      "Choose a landscape and make four small value thumbnails with different crops or focal points.|Group large masses and simplify distant textures; select the strongest thumbnail.|Observe a natural object from the scene or a related reference and make a detailed study.",
      "Four landscape thumbnails and one natural-object study.",
      "Do the thumbnails read clearly with few details?",
      "What did the detailed object study reveal that the thumbnails omitted?"
    ],
    [
      "Choose four combinations of graphite, charcoal, ink and watercolor using compatible materials.|Test each on labeled scrap paper, varying application order and water or pressure.|Compare value, texture, adhesion and control; choose a preferred combination for later work.",
      "Four labeled mixed-media samples and a brief selection rationale.",
      "Are your choices based on actual material tests?",
      "Which unexpected effect might become part of your visual style?"
    ],
    [
      "Choose a simple story, memory or imagined scene and list its essential objects or symbols.|Gather and credit visual references for setting, objects and figures as needed.|Draw three alternative thumbnails using scale, placement and lighting to suggest the narrative; choose one concept.",
      "Three thumbnails and one credited reference sheet.",
      "Can the viewer infer a story from the visual arrangement?",
      "Which visual element communicates the narrative most clearly?"
    ],
    [
      "Choose a theme and establish shared constraints such as palette, motif, format or line quality.|Plan three related illustrations in thumbnails using at least two traditional media across the series.|Test material combinations and begin the first two illustrations; keep preliminary sketches.",
      "Three illustration plans and two works in progress.",
      "Do the planned pieces share a recognizable visual language without becoming identical?",
      "Which constraint helped you unify the series?"
    ],
    [
      "Review all three illustration plans and finish the works using at least two traditional media.|Display them side by side and revise inconsistencies in palette, value or mark-making as needed.|Write a short series statement explaining the theme, materials and shared visual choices; document the finished pieces.",
      "Three finished illustrations and a short series statement.",
      "Does the collection feel coherent while each piece stands on its own?",
      "What visual language emerged across the collection?"
    ]
  ],
  [
    [
      "Gather ten previous artworks or clear images of them.|Make a simple inventory noting medium, subject, palette, composition and recurring interests.|Group the works by recurring themes or choices and identify strengths and challenges supported by examples.",
      "An inventory of ten works and a short strengths/themes/challenges analysis.",
      "Are your conclusions based on patterns across actual work?",
      "Which recurring choice surprised you?"
    ],
    [
      "Select an artist whose work connects to your interests and use reliable sources.|Analyze one work's process, formal decisions and context; identify a technique you want to learn.|Make a clearly labeled technique study rather than presenting a copy as your original work; credit the source.",
      "One short artist analysis and one credited technique study.",
      "Does the study demonstrate a specific learned technique?",
      "How might you adapt the technique into your own voice?"
    ],
    [
      "Begin with a list of ten possible concepts drawn from experiences, questions or interests.|Use words, mind maps or rough sketches to expand each idea; consider available media and time.|Select three concepts with strong personal relevance and visual potential; explain why each is worth developing.",
      "Ten concept ideas and three developed candidates.",
      "Are the selected concepts specific enough to develop visually?",
      "Which idea has the strongest personal meaning?"
    ],
    [
      "Choose one of your three concepts and gather relevant images, colors, textures and objects.|Organize references on a board; credit external sources and separate inspiration from work you intend to reproduce.|Draw six small thumbnails exploring different compositions and identify promising directions.",
      "One credited reference board and six thumbnails.",
      "Do the references support the concept rather than dictate a copied design?",
      "Which reference led to an unexpected compositional idea?"
    ],
    [
      "Choose a personal story or theme and identify visual symbols that express it.|Plan several arrangements, considering context, placement and relationships between symbols.|Create an original symbolic artwork and write a brief explanation of the visual decisions.",
      "One original artwork and an explanation of symbolism.",
      "Do the symbols work together as a coherent visual narrative?",
      "Which symbol changed meaning during development?"
    ],
    [
      "Define the central idea of a collection and choose a consistent medium, palette, format or visual motif.|Plan six to eight pieces with distinct compositions or subjects that support the shared direction.|Create a thumbnail for each piece and note the materials, constraints and intended variations.",
      "A six-to-eight-piece collection plan with thumbnails.",
      "Does the collection balance unity and variety?",
      "Which constraint is most useful for keeping the series coherent?"
    ],
    [
      "Review your collection plan and choose two or three works to begin.|Prepare references, surfaces and materials; block in the main composition of each work before refining details.|Work on the pieces in parallel and save photographs or notes of meaningful iterations.",
      "Two or three works in progress and a process record.",
      "Are the works developing in the shared direction without becoming repetitive?",
      "What did comparing works in progress reveal?"
    ],
    [
      "Review the existing works and identify two or three additional pieces to develop.|Continue production using the established constraints while responding to discoveries from earlier pieces.|Compare the new work with earlier pieces and revise at least one area that strengthens the collection.",
      "Two or three additional works in progress and evidence of earlier refinements.",
      "Does new work extend the idea while retaining coherence?",
      "Which discovery prompted you to revise an earlier piece?"
    ],
    [
      "Display the series together and describe each work before judging it.|Evaluate the shared theme, visual hierarchy, technical execution and consistency; identify specific weaknesses.|Choose at least two pieces to revise, record intended changes, and compare before-and-after results.",
      "A written series critique and two documented revisions.",
      "Are revisions tied to specific evidence rather than vague dissatisfaction?",
      "Which revision made the greatest difference to the collection?"
    ],
    [
      "Review your collection and list its main ideas, materials and methods.|Draft a 150–250 word artist statement explaining what the work explores, how it was made and why the choices matter.|Write a separate concise factual biography, including only relevant experience; edit both for clarity and accuracy.",
      "A 150–250 word artist statement and concise biography.",
      "Does the statement explain the work while the biography describes the artist?",
      "Which sentence most clearly communicates your artistic intention?"
    ],
    [
      "Finish remaining works and inspect each for presentation quality.|Photograph or scan each piece using even light, accurate color and straight alignment; crop consistently without distorting the art.|Record title, medium, dimensions and date for each piece; arrange the images in a provisional portfolio sequence.",
      "Documented artwork images, complete metadata and a provisional sequence.",
      "Are images accurate, consistently presented and correctly labeled?",
      "Which presentation change made your work easier to understand?"
    ],
    [
      "Select six to eight finished works and arrange them in a purposeful sequence.|Finalize your artist statement and biography, check image quality and artwork metadata, and assemble the portfolio in your preferred format.|Review the complete presentation and write a reflection identifying three specific next learning goals.",
      "A six-to-eight-work portfolio, artist statement and final reflection.",
      "Does the portfolio communicate a coherent body of work and your artistic development?",
      "What three learning goals will guide your next body of work?"
    ]
  ]
];
const guidedAssignments=[...guidedAssignmentsPart1,...guidedAssignmentsPart2];
for(let ci=0;ci<courses.length;ci++)for(let wi=0;wi<courses[ci].weeks.length;wi++){
 const [steps,deliverables,selfCheck,reflectionPrompt]=guidedAssignments[ci][wi];
 Object.assign(courses[ci].weeks[wi],{steps:steps.split("|"),deliverables,selfCheck,reflectionPrompt});
}

// Design electives: append after the original eight courses' enrichment passes.
// All existing published course and assignment IDs remain unchanged.
const designVideoSources={
  "fundamentals": [
    "LearnFree — Beginning Graphic Design: Fundamentals",
    "YqQx75OPRa0"
  ],
  "layout": [
    "LearnFree — Beginning Graphic Design: Layout & Composition",
    "a5KYlHNKQB8"
  ],
  "color": [
    "LearnFree — Beginning Graphic Design: Color",
    "_2LLXnUdUIc"
  ],
  "type": [
    "LearnFree — Beginning Graphic Design: Typography",
    "sByzHoiYFX0"
  ],
  "images": [
    "LearnFree — Beginning Graphic Design: Images",
    "MELKuexR3sQ"
  ],
  "brand": [
    "LearnFree — Beginning Graphic Design: Branding & Identity",
    "l-S2Y3SF3mM"
  ],
  "stylescape": [
    "The Futur — How To Design Brand Identity Stylescapes",
    "lGmPCutgI2o"
  ],
  "identity": [
    "The Futur — Identity Design: Branding",
    "pR7tMnKghDs"
  ],
  "logo": [
    "Satori Graphics — My ENTIRE Logo Design Process (Works Every Time!)",
    "KU5T3HlCxPw"
  ],
  "logo2": [
    "Satori Graphics — The ONLY Logo Design Tutorial You'll Ever Need! (Professional Reveals All)",
    "Nj8awGyr_oE"
  ],
  "grid": [
    "Satori Graphics — Learn EVERY Graphic Design Grid In 8 Minutes!",
    "gUzkRue28VI"
  ],
  "composition": [
    "Satori Graphics — The FULL 2026 Guide To Layout & Composition For Designers!",
    "PKfZ1gnVJ44"
  ],
  "hierarchy": [
    "Satori Graphics — The FULL Guide To Visual Hierarchy (Fix Your Design Balance)",
    "5yjYe9aDSBM"
  ],
  "vector": [
    "June Escalada — Vector vs Raster Images (What's the Difference? When to Use Which)",
    "dBSekRc5ESo"
  ],
  "inkscape": [
    "Skills Factory — Inkscape: Tutorial for Beginners in 13 Minutes",
    "rFYQW2DCM2I"
  ],
  "contrast": [
    "Pimp my Type — FIX Color Contrast: Accessibility in Web & UI Design",
    "gdohlUn7fVQ"
  ],
  "infographic": [
    "Flux Academy — Create custom infographics (Adobe Illustrator Tutorial)",
    "hYKQTAqQTp0"
  ],
  "charts": [
    "Venngage — How to Pick the RIGHT Charts For Your Data",
    "aUk4npRmjL8"
  ],
  "campaign": [
    "Adobe Express — Creating a Brand Identity",
    "_YkWys5hJj4"
  ],
  "print": [
    "Imprimerie À Réaction — GRAPHIC DESIGN: Preparing a file for printing (Illustrator & InDesign)",
    "8AhKx94dKUg"
  ],
  "export": [
    "Print Design Academy — Export a Print-Ready PDF from InDesign (2025 Tutorial)",
    "_yMYl0yWEfU"
  ],
  "portfolio": [
    "The Futur — Design Portfolio Review: Young Guns 2 Episode 2",
    "UJo7a_9IGBM"
  ],
  "portfolio2": [
    "The Futur — Designer as Entrepreneur, Going Beyond Design: CSUN Portfolio review",
    "ur4V9tKfvaA"
  ],
  "history": [
    "Domestika — History of Typography",
    "Oo5LCXPkkhc"
  ],
  "typecourse": [
    "Envato — The Ultimate Guide to Typography | FREE COURSE",
    "yAuUDyUC-GM"
  ],
  "anatomy": [
    "Envato — A to Z of Typography: Tips, Tricks, and Hacks!",
    "RExxbsp4NiI"
  ],
  "classify": [
    "Envato — Typography Basics: Typeface Classification | FREE COURSE",
    "YekEQIJ-J5U"
  ],
  "tracking": [
    "Satori Graphics — The BEST Way To Understand Tracking & Kerning Typography",
    "vo34Vp6_vkA"
  ],
  "leading": [
    "Graphic Design How To — Kerning, tracking and leading: what's the difference?",
    "31cEE0FbO8c"
  ],
  "rules": [
    "The Futur — Typography Tutorial: 10 rules to help you rule type",
    "QrNi9FmdlxY"
  ],
  "critique": [
    "The Futur — Typography Critique Week 2: Two Weights, One pt. Size",
    "vZUiUXKqVQA"
  ],
  "setting": [
    "Leo Rivero — Typography Tips for Graphic Design Students Tutorial",
    "WRAy2mkIBOo"
  ],
  "webtype": [
    "Envato — Web Typography Fundamentals",
    "UiIPER_Kwss"
  ],
  "text": [
    "BONT — 15 rules to adjust typography like a pro (Web Design tutorial)",
    "273iUvw2ljw"
  ],
  "editorial": [
    "Stephen Kelman — InDesign: Grid Systems Tutorial for Editorial Layout Design",
    "_2LRY_gJ4YQ"
  ],
  "baseline": [
    "Stephen Kelman — InDesign: Working with Modular Baseline Grids",
    "KtgygB-gvFo"
  ],
  "posters": [
    "The Futur — How To Use Type: Typography Posters Review & Critique Part 1",
    "YQO5WaWAfuI"
  ],
  "licensing": [
    "Jeremy Mura — Font licensing 101 for graphic designers",
    "LUJsT-V8rgs"
  ]
};
for(const [key,[title,watchId]] of Object.entries(designVideoSources)){
 resources["design_"+key]=[title,"https://www.youtube.com/watch?v="+watchId,"Video lesson"];
}
const designElectives=[
  {
    "id": "ART 203",
    "title": "Graphic Design and Visual Communication",
    "category": "Design",
    "level": "Intermediate",
    "icon": "▦",
    "color": "#275f74",
    "description": "Develop visual communication skills through creative briefs, layout, color, typography, vector illustration, branding, infographics, campaign systems and print/digital production.",
    "materials": "Sketchbook, pencil, computer, vector and layout tools (e.g. free Inkscape and Scribus), optional image editor and printer. Paid Adobe software is not required. Keep source files and exports on your own storage.",
    "refs": [
      "fundamentals",
      "layout",
      "color",
      "brand",
      "vector",
      "inkscape"
    ],
    "review": "portfolio",
    "weeks": [
      [
        "Design as visual communication",
        "Design solves a communication problem for a specific audience. Define the message, purpose and constraint before making stylistic choices. Visual form is successful when it helps someone understand or act.",
        "Analyze three examples and design a simple event announcement for a fictional community workshop.",
        "fundamentals layout hierarchy",
        "Study design elements, composition and reading order. Identify where the eye begins and where it goes next.",
        "Collect three different public-facing designs for reference and write their likely audience, message and intended action; do not copy their layouts.|Invent a community workshop and write a one-sentence objective, audience, event name, date, location and call to action.|Sketch six small black-and-white layouts using boxes and simple text; change scale, position and balance rather than decoration.|Develop one sketch into a letter-size announcement. Show it to someone or view it at thumbnail size and revise the reading order.",
        "Three annotated references, a brief, six thumbnails and one revised letter-size design (PDF or PNG).",
        "Can a viewer quickly identify the event, date and next action without your explanation?",
        "Which change helped the announcement communicate its purpose most effectively, and why?"
      ],
      [
        "Creative briefs, research and concepts",
        "A brief converts an ambiguous request into a testable objective. Moodboards establish a visual direction, while divergent thumbnails explore several possible solutions.",
        "Develop a client-style brief and two visual directions for a fictional independent café, bookshop or community organization.",
        "identity stylescape logo",
        "Watch the identity distinction, visual-direction demonstration and logo workflow through research and early concepts. Focus on audience, research and alternatives.",
        "Choose one fictional organization and describe its audience, objective, personality, deliverables and constraints in 150 words or less.|Review five organizations serving similar audiences and note recurring colors, type and visual cues; identify one opportunity to stand apart.|Assemble two contrasting moodboards with credited references, three adjectives and a proposed palette/type direction for each.|Sketch eight possible concepts, four per direction. Choose a direction and write three reasons that connect it to the brief.",
        "One brief, five research notes, two moodboards, eight sketches and a short rationale.",
        "Are the two directions visibly distinct and both plausible responses to the audience and brief?",
        "What did the research change about your first instinct, and how did you avoid copying a reference?"
      ],
      [
        "Layout and visual hierarchy",
        "Size, weight, proximity, contrast and negative space control reading order. Alignment creates relationships between elements even without visible boundaries.",
        "Use the same copy to produce three poster layouts with different hierarchies.",
        "layout composition hierarchy",
        "Study alignment, spacing, visual weight, points of interest and purposeful white space.",
        "Write short fictional exhibition copy: title, subtitle, date, venue, and one call to action. Keep it identical in all versions.|Use only black, white and one gray; create three layouts prioritizing the title, date or key message in turn.|Align elements to a consistent edge or grid and group related information with spacing.|Shrink each to 25% and conduct a five-second reading test. Revise the strongest design and annotate the hierarchy.",
        "Three poster drafts plus one revised poster and reading-order annotations.",
        "Is the intended first, second and third read apparent without relying on color?",
        "Which layout communicates best for a passing viewer, and which design decisions explain that result?"
      ],
      [
        "Color systems and accessibility",
        "A design palette assigns roles to colors rather than treating all colors equally. Value contrast supports legibility; information should not depend on color alone.",
        "Create an accessible visual palette and apply it to two versions of a promotional graphic.",
        "color contrast hierarchy",
        "Study palette relationships, value contrast and accessible text/UI contrast. Use the contrast lesson to check text and non-color signals.",
        "Choose a fictional event and create three palettes of three to five colors with distinct moods; label background, text and accent roles.|Select one palette and produce a light and dark promotional card using the same copy.|Check common text/background pairs with a contrast checker (aim for at least 4.5:1 for normal-sized digital text and 3:1 for large text). Replace failing pairs.|Inspect both in grayscale and add a text label, shape or pattern wherever color alone conveys meaning. Record the final color values.",
        "Three palette studies, two revised card designs and a palette sheet with color values and contrast results.",
        "Can the card be read clearly in grayscale and are important normal-text color pairs at least 4.5:1?",
        "Which color decision changed after testing readability, and how did it affect the intended mood?"
      ],
      [
        "Typography for graphic designers",
        "Type choices convey a voice as well as words. Limit families, establish roles and make differences in type size and weight intentional.",
        "Create a typographic flyer and a companion social graphic using a consistent type system.",
        "type rules typecourse critique",
        "Review type terminology, functional versus expressive type, type families and font combinations (type course sections 2.2 and 4.1–4.2). Watch the critique for hierarchy and spacing.",
        "Choose two openly licensed typefaces or use a single family with several weights. Record each family and its license source.|Define a title, subtitle, body and small-detail style with sizes, weights and line spacing.|Create two flyer concepts from the same copy and choose the strongest. Adapt its hierarchy to a square social image without squeezing the text.|Print or view the flyer at actual size and the social image on a phone-size canvas; correct awkward spacing and weak contrast.",
        "Two flyer concepts, a final flyer, matching square graphic and four-role type style sheet.",
        "Do title, body and supporting information look deliberately related and remain legible in both formats?",
        "Where did type choice contribute to tone, and where did restraint improve clarity?"
      ],
      [
        "Vector illustration and image selection",
        "Vector art uses scalable paths; raster images use pixels and need enough resolution at their intended size. Consistent shapes, strokes and image treatment build a visual language.",
        "Create a four-icon vector set and two image-led compositions.",
        "vector inkscape images fundamentals",
        "Study bitmap/vector differences, basic drawing and node-editing tools, image quality and the design elements that support consistent icons.",
        "Choose four related concepts for your fictional organization. Draw three silhouette thumbnails for each.|Build four original vector icons on identical square artboards using consistent stroke or fill, corner treatment and optical scale.|Export the set as SVG and PNG; inspect at both small and large size and correct awkward nodes or details.|Choose one original photograph or an appropriately licensed photo; record the source and make two crop/layout variations with one icon and a headline.",
        "Four editable vector icons, SVG/PNG exports, two photo compositions and source credit.",
        "Do the icons remain recognizable at small size, feel like a family, and use images with adequate resolution and documented permission?",
        "Which aspect of the vector set required optical correction instead of exact geometric matching?"
      ],
      [
        "Grid systems and editorial composition",
        "Grids create consistent margins, columns and spacing. A layout may span several columns or intentionally break a grid to emphasize information while retaining structure.",
        "Design a two-page editorial spread for a short original article.",
        "grid composition layout editorial",
        "Compare column, modular and asymmetrical grids; watch the editorial grid demonstration for applying margins and gutters.",
        "Write or supply 250–400 words of original article copy and choose two original or openly licensed images; create image credits.|Sketch a two-page spread using a two-column and a four-column approach. Mark margins, gutters and image spans.|Build the chosen spread with running text, headline, byline, captions and page numbers. Use paragraph styles or consistently recorded formatting.|Inspect the pages at actual size and in thumbnail view. Correct awkward line breaks, spacing, alignment and image crops.",
        "Two grid thumbnails, final two-page spread as PDF, and a grid overlay or screenshot.",
        "Are alignment, gutters and margins consistent, and do the headline, images and body guide the reader smoothly?",
        "Which grid constraints improved your layout, and where did you choose to depart from them?"
      ],
      [
        "Logo design and visual identity",
        "A logo is a recognizable identifier within a broader identity system. Simplicity, distinction and adaptability matter more than decoration.",
        "Design an original logo system for the fictional organization established earlier.",
        "brand logo logo2 vector",
        "Follow the logo project from audience research through sketching, vector refinement, testing and presentation. Review the longer tutorial's concept and presentation sections.",
        "Reopen your week 2 brief and list five visual requirements for the mark. Sketch at least twelve different symbol or wordmark ideas.|Select three concepts and redraw them in black and white. Evaluate each for relevance, distinctiveness, silhouette and readability.|Build one editable vector mark with primary, compact and reversed variants. Test at 24 pixels, on a dark background and in a one-color print mockup.|Create a page showing the logo variants, a clear-space rule, minimum test size and two misuse examples.",
        "Twelve sketches, three developed concepts, editable final vector mark, exported variants and a logo usage sheet.",
        "Is the mark recognizable in monochrome and at small size without resembling a reference logo?",
        "What made your final mark more suitable for the organization than the rejected directions?"
      ],
      [
        "Information design and infographics",
        "Information design makes comparisons and relationships understandable. Chart form should match the question; scales, units, labels and sources keep the message accurate.",
        "Build an infographic using a small, transparent dataset.",
        "charts infographic hierarchy contrast",
        "Study chart selection, infographic construction, hierarchy and contrast. Focus on how labels, units and visual encodings affect understanding.",
        "Choose a low-stakes question, such as your own weekly sketching time, and collect 5–8 labeled values with units. Clearly mark invented practice data if used.|Sketch a bar chart and one alternative suited to your question; select the one that makes comparison easiest.|Build a one-page infographic with a headline, chart, labels, units, source/date note and short takeaway. Use a zero baseline for ordinary bars and avoid decorative distortion.|Ask someone to identify the main takeaway or conduct your own reading test. Check every plotted value against the source and refine contrast and spacing.",
        "Data table, two chart thumbnails, final infographic and an accuracy/readability checklist.",
        "Can a viewer identify the main comparison, values and units without guessing, and is every value represented truthfully?",
        "How did the chart type, hierarchy or labels change the interpretation of the information?"
      ],
      [
        "Campaigns and adaptable design systems",
        "A campaign repeats a recognizable visual language across different contexts. A system specifies rules and roles, rather than making every format an identical crop.",
        "Create a mini campaign for the fictional organization using your logo and palette.",
        "brand campaign stylescape hierarchy",
        "Review identity systems, the brand-template demonstration, visual direction and hierarchy across varied formats.",
        "Define one campaign objective and a short message. Choose your previous logo, type roles, palette and image treatment.|Sketch a portrait poster, square social graphic and wide digital banner as separate compositions; note how each context changes the reading order.|Build all three formats using the same visual system but adjust scale, placement and copy length to each format.|Place the three designs side by side and revise inconsistencies in spacing, voice, type and color. Make a one-page style guide.",
        "Three finished campaign assets, three sketches and a one-page campaign style guide.",
        "Do all formats feel related while remaining readable and effective in their own dimensions?",
        "Which rule unified the campaign most strongly, and which component needed the most adaptation?"
      ],
      [
        "Production, print and digital delivery",
        "Production translates a design into reliable files. Print work needs the requested bleed, margins, image resolution and color profile; digital work needs correct dimensions, file format and legibility.",
        "Prepare a production-ready package for your campaign with print and digital exports.",
        "print export vector images",
        "Study bleed, safe margins, color modes, image resolution and PDF export; review vector and raster formats. Apply equivalent controls in the tools you use.",
        "Choose a print size and write a practice printer specification, such as 8.5 × 11 inches, 0.125-inch bleed and 300 ppi for raster images at final size; use an actual printer's specification if available.|Set up the poster to the specified trim and bleed; check safe margins, missing images, type, image resolution and requested color profile. Extend background art to the bleed.|Export a PDF with the bleed and requested settings using a print-capable application. Reopen it and check trim, text, images and page dimensions. Mark it a proof if the tool cannot meet the requested output profile.|Export a digital PNG or JPG at the agreed pixel size and any vector artwork as SVG. Name files clearly and retain editable source files with image/font license notes.",
        "One print PDF/proof, at least two digital exports, editable source files and a production checklist.",
        "Can another person identify and open the correct files, and does the print proof meet the stated specification or clearly flag exceptions?",
        "Which production issue would have been easiest to miss without preflight, and what is your new workflow check?"
      ],
      [
        "Final graphic design portfolio project",
        "A design case study demonstrates the problem, decision process, iterations and final deliverables. The final presentation should show both visual quality and evidence of effective communication.",
        "Complete a coherent brand and campaign case study for your fictional organization.",
        "logo2 campaign portfolio portfolio2 print",
        "Review practical logo presentation, identity applications, portfolio critique and print preparation. Revisit the sections that address your final deliverables.",
        "Revisit your brief, select your strongest identity and campaign assets, and identify three design issues to resolve. Refine them with your self-checks from earlier weeks.|Assemble a 6–10 page case study: brief/audience, research, concept sketches, logo system, style guide, campaign applications, and a final outcome page.|Include final print and digital exports, original editable files, credits and license notes. Explain any production limitations honestly.|Present or review your case study at actual size and in thumbnail view. Revise the sequence and write a concise conclusion about how the results meet the brief.",
        "6–10 page case-study PDF, logo and style guide, three campaign applications, print/digital files and source/credit notes.",
        "Does the case study explain decisions, show original process evidence, and demonstrate a consistent, usable system that meets the brief?",
        "Which design decision best solved the original communication problem, and what would you improve in a real client revision?"
      ]
    ]
  },
  {
    "id": "ART 204",
    "title": "Typography and Letterform Design",
    "category": "Design",
    "level": "Intermediate",
    "icon": "Aa",
    "color": "#74516b",
    "description": "Study type history, anatomy, classification, spacing, font pairing, hierarchy, expressive lettering, editorial composition and accessible digital typography.",
    "materials": "Sketchbook, pencil, computer, licensed fonts (openly licensed fonts are sufficient), vector and layout tools such as Inkscape and Scribus, optional printer. Paid Adobe software is not required. Keep source files and exports on your own storage.",
    "refs": [
      "history",
      "typecourse",
      "anatomy",
      "classify",
      "rules",
      "licensing"
    ],
    "review": "critique",
    "weeks": [
      [
        "History of type and letterform anatomy",
        "Type evolved through writing, printing and digital technology. Letterform anatomy describes how proportions, terminals and counters affect recognition and character.",
        "Create a labeled type-anatomy sheet and a short illustrated timeline.",
        "history typecourse anatomy classify",
        "Study the history and terminology sections of the Envato course (1.2–1.3, 3.1), the Domestika history lesson, letterform vocabulary and classification.",
        "Make a timeline with six milestones from movable type through digital type; describe each in your own words and note your sources.|Choose a serif and sans-serif family. Set a sample such as 'Hamburgefontsiv 0123' large enough to examine the letters.|Label baseline, x-height, cap height, ascender, descender, counter, bowl, stem, serif and terminal where visible. Compare the two families.|Draw or trace the outlines of five individual glyphs from a font you are licensed to use for study; annotate differences in proportions and stroke structure.",
        "A six-point timeline, two labeled anatomy samples and five comparative glyph studies.",
        "Are labels accurate, distinguishable and placed on actual features rather than guesses?",
        "Which historical or anatomical distinction most affected how you perceive a typeface?"
      ],
      [
        "Typeface classification and families",
        "Typefaces are grouped by structural characteristics and historical context. Families provide related weights, widths and styles; classifications are useful descriptions, not fixed rules.",
        "Build a type classification and family specimen reference sheet.",
        "classify typecourse anatomy type",
        "Study type classification and families (type course sections 2.1–2.3), character structure and font terminology.",
        "Select six typefaces from available, appropriately licensed fonts: old-style serif, transitional or modern serif, slab serif, humanist or geometric sans, a second contrasting sans, and display or script.|Set the same alphabet sample, numerals and short sentence for each at the same apparent size. Label family, category, and three visual traits.|Choose one family and show at least four available weights or styles; compare italic with upright and explain how you would use each.|Arrange the examples on a single reference sheet or two-page spread and add a source/license note for each family.",
        "Six classified specimens, one family comparison, and source/license notes.",
        "Can another student use your sheet to tell families apart based on observable traits rather than names alone?",
        "Which category boundaries were difficult to distinguish, and what evidence informed your classification?"
      ],
      [
        "Kerning, tracking and spacing",
        "Kerning adjusts spacing between individual letter pairs; tracking changes spacing across a run of text. Optical spacing balances perceived gaps, which are rarely geometrically equal.",
        "Create before-and-after spacing studies using display words and a short headline.",
        "tracking leading rules anatomy",
        "Focus on pair spacing, overall tracking and optical relationships. Compare the type rules lesson with the practical spacing demonstrations.",
        "Set the words 'AVATAR', 'WAVE', 'TYPE', 'To', 'VA' and one title of your choice in a large serif or sans-serif. Keep a copy of the default version.|Make tight, neutral and loose tracking variations on the title without altering size or weight.|Manually kern at least six awkward pairs in the large words. Compare the visible gaps around diagonals and round shapes and mark adjusted pairs.|Create a final corrected title lockup, compare it at thumbnail and larger size, and label the settings or manual adjustments.",
        "Six before/after word studies, three tracking variants and one final title lockup.",
        "Do letter pairs feel evenly spaced by eye without touching or separating unintentionally?",
        "Which pair needed the most correction, and why was mathematical spacing insufficient?"
      ],
      [
        "Leading, measure and paragraph rhythm",
        "Readable paragraphs balance line length, line spacing and type size. Paragraph shape, alignment, spacing and consistent baselines influence the flow of continuous reading.",
        "Typeset the same 200–300 words in four paragraph compositions.",
        "leading setting text typecourse",
        "Focus on line height, paragraph width, rags and common typesetting errors; review the type course's 3.2–3.3 sections.",
        "Write or choose 200–300 words of original or public-domain text. Choose one readable typeface and keep content, size and font constant initially.|Create four variants: narrow/tight, wide/tight, narrow/comfortable and wide/comfortable. Record line length and leading settings; use roughly 45–75 characters per line as a starting point for continuous text.|Choose the best width and compare left aligned and justified settings. Correct conspicuous word gaps, awkward rags, widows and orphans.|Refine one page with a consistent paragraph separation strategy and actual-size reading test. Record font size, column width and leading.",
        "Four paragraph studies, two alignment comparisons and one polished text page with settings.",
        "Is continuous reading comfortable, and are the lines and paragraph breaks free from distracting spacing errors?",
        "Which combination of width and leading felt most natural to read, and what did testing reveal?"
      ],
      [
        "Hierarchy and modular type scales",
        "A type hierarchy assigns distinct roles to headings, subheadings, body and captions. Repeated styles, spacing and weight can communicate structure with only a few sizes.",
        "Design an information sheet with three hierarchy approaches and a repeatable type scale.",
        "type rules critique hierarchy",
        "Study functional typography, hierarchy, emphasis with weight and scale, and spacing. Pay attention to how the critique solves hierarchy with limited variation.",
        "Create original copy for a fictional lecture: title, speaker, standfirst, two sections, schedule and contact or call to action.|Use one family and create three compositions: hierarchy by size, hierarchy by weight, and hierarchy by size plus spacing.|Choose one system and define five roles with font size, weight, line spacing and spacing before/after. Use a consistent scale or consciously justify exceptions.|Apply your roles to a second lecture sheet using different copy of similar length and check reading order at both actual and thumbnail size.",
        "Three hierarchy studies, a five-role type style sheet and a second matching information sheet.",
        "Is the structure apparent even in grayscale, and can the same type styles be reused on different copy?",
        "Which change produced the clearest hierarchy with the fewest typographic styles?"
      ],
      [
        "Typeface selection, pairing and licensing",
        "Choose typefaces for audience, tone and reading conditions. Pairing works through purposeful harmony and contrast; font licensing depends on the actual font and intended use.",
        "Create three type-pairing systems for a fictional magazine, museum or small business.",
        "typecourse webtype licensing rules",
        "Study font selection and pairings (type course 4.1–4.2; web course choosing and pairing sections), typographic roles and licensing. Read the actual license of selected fonts.",
        "Write a brief describing your audience, desired tone, media and reading needs. Choose six candidate fonts from sources with accessible license terms.|Build three heading/body combinations using the same text; label roles and compare stroke contrast, x-height, proportions and mood.|Test body type at small reading size and headings at larger sizes. Reject pairings that compete or appear unintentionally similar.|Choose one system, document family, weights, sizes and why they work together. Record font source and license terms relevant to your planned print or digital use.",
        "Three pairing boards, one chosen type system, rationale and a font source/license record.",
        "Do fonts serve different roles yet feel coherent, and have you verified their permitted uses for your project?",
        "Which combination best expresses the brief, and what made two apparently attractive choices less appropriate?"
      ],
      [
        "Grids, alignment and baseline rhythm",
        "A typographic grid aligns content across pages. Column widths, gutters and baseline rhythm make different text blocks relate without making every element identical.",
        "Build a four-page text-led booklet using a column grid and consistent paragraph styles.",
        "grid editorial baseline setting",
        "Study grid families, editorial construction, modular baseline grids and paragraph shape. Translate software demonstrations into your own layout tool as needed.",
        "Write or select a short permitted article of 400–600 words and divide it into a title, introduction, sections and captions or side notes.|Sketch two alternatives for a four-page booklet, with margins, gutters and one or more columns. Define a body-text baseline interval or consistent line-spacing unit.|Create the booklet with a headline, body, subheads, page numbers and optional captions. Align prose blocks across spreads using the chosen spacing rhythm.|Check the first and last lines of facing columns, overflowing text, widows/orphans and margins. Correct inconsistencies and capture a grid overlay.",
        "Two grid sketches, a four-page booklet PDF, grid overlay and paragraph style specifications.",
        "Do facing pages have consistent alignment and rhythm without forced line breaks or crowded columns?",
        "Where did the grid simplify a decision, and where did the content require flexibility?"
      ],
      [
        "Expressive typography and type posters",
        "Expressive typography uses the shape and arrangement of words to convey meaning. Even a playful treatment needs a clear focal point and intentional relationship between form and message.",
        "Build three original typographic posters using a selected short phrase.",
        "rules posters critique composition",
        "Study expressive vs functional type, poster critique, visual flow and layout. Apply lessons to your own concept instead of recreating the demonstrations.",
        "Choose an original short phrase (3–7 words) that suggests motion, emotion or contrast. Write three distinct interpretations of it.|Make nine small black-and-white thumbnails; vary scale, orientation, repetition, negative space or letter placement.|Develop three posters, each representing a different interpretation. Keep the words readable where understanding is necessary; use a deliberate exception only when it supports the idea.|Review the posters at thumbnail and print size. Revise one for focal point, spacing and expressive relationship to the phrase.",
        "Nine thumbnails, three full-size posters and one refined version with a short concept note.",
        "Does each version communicate a distinct idea through typography rather than decorative effects alone?",
        "Which manipulation of letterforms or space communicated the phrase's meaning most convincingly?"
      ],
      [
        "Wordmarks and custom letterforms",
        "A wordmark is a name arranged as a distinctive typographic identifier. Custom alterations should preserve essential character recognition and be tested at practical sizes.",
        "Develop an original custom wordmark for a fictional product, event or publication.",
        "anatomy tracking logo inkscape",
        "Study letterform features, optical spacing, logo concept refinement and vector path editing. Use the logo demonstration as a process reference.",
        "Invent a short name and define its audience and three desired qualities. Sketch twelve lettering or type-based treatments without tracing an existing logo.|Choose three directions and refine proportions, terminals and overall silhouette. Make a final version in a vector editor, using original lettering or a font whose license permits the planned use/modification.|Adjust optical spacing and compare black, reversed and small-size versions. Remove details that disappear or cause confusion.|Save an editable master and export SVG/PNG variations. Document the typeface/license or identify the lettering as your own.",
        "Twelve sketches, three refined directions, final editable wordmark, monochrome/reversed exports and a source note.",
        "Can the name be recognized at small size, and do custom details support rather than obscure the intended character?",
        "Which letterform modification improved distinctiveness without harming readability?"
      ],
      [
        "Editorial typography and multi-level text",
        "Editorial type coordinates titles, body text, captions, quotes and navigational details. Consistent text styles and careful line breaks make complex content approachable.",
        "Create a two-spread magazine feature using an original or public-domain article.",
        "editorial baseline setting text",
        "Review editorial grids, baseline alignment, paragraph shape, small caps and common microtypography problems.",
        "Prepare 500–700 words of permitted text with title, deck, subheads, a pull quote, byline and captions. Use original or permitted images and keep credits.|Define styles for at least six text roles and a two-spread grid. Develop one bold opening spread and one text-led continuation spread.|Apply styles consistently, align captions to images, and proof punctuation, quotation marks, hyphens, line breaks, widows/orphans and overset or missing text.|Export a four-page PDF and read at intended size. Make corrections and document one important before-and-after change.",
        "Four-page editorial feature, six-role style sheet, proofing checklist and a before/after detail.",
        "Are the text roles coherent across spreads, images credited, content complete and long reading passages comfortable?",
        "What detail-level typesetting issue had the greatest impact on the perceived quality of the entire layout?"
      ],
      [
        "Digital typography and accessible reading",
        "Screen typography adapts to available space. Readable type size, line height, contrast and flexible text wrapping matter more than fixed visual perfection.",
        "Build responsive typography mockups for a small article or landing page.",
        "webtype text contrast typecourse",
        "Focus on legibility, type scales, text styles, web typesetting and accessible contrast; review common errors from typecourse 3.2–3.3.",
        "Use 200–350 words of original copy with a heading, subheading, body, link and call to action. Define type styles for each role.|Design mobile (about 360 px) and desktop (about 1200 px) layouts. Use a sensible starting body size (e.g. 16–18 px) and line height, and constrain long desktop lines.|Check text/background contrast: target at least 4.5:1 for normal digital text and 3:1 for large text. Distinguish links through more than color and check that text wraps naturally.|Create a narrow or enlarged-text stress test without clipping. If implementing in HTML/CSS, test browser zoom and wrapping; if using mockups, label this a visual simulation rather than a complete accessibility audit.",
        "Mobile and desktop mockups, enlarged-text/narrow test, type style table and contrast results.",
        "Is the content legible and intact at narrow and wide sizes without relying on color alone to distinguish links?",
        "Which typography decision had to change between screen sizes, and why did that improve reading?"
      ],
      [
        "Final typography specimen and applications",
        "A type specimen demonstrates a family's structure, range and practical possibilities. A strong project combines technical precision, expressive voice, consistency and thoughtful presentation.",
        "Create a six-to-eight-page type specimen booklet with two real-world design applications.",
        "typecourse anatomy posters editorial portfolio",
        "Revisit classification, anatomy, spacing and pairing; study poster critique, editorial grid construction and portfolio presentation.",
        "Choose an openly licensed family with a useful character set and several weights or styles. Research its designer or foundry and record factual sources and license.|Plan a six-to-eight-page booklet with cover, anatomy/classification, alphabet and numerals, family range, spacing/text samples and expressive composition. Define the grid and style roles.|Typeset the booklet with live text where possible. Add two coordinated applications such as a type-led poster and article page; check kerning, leading, hierarchy, contrast and actual-size readability.|Export the booklet and applications as PDFs/PNGs, retain editable source files and credits, and present a concise rationale for your type choices. Review and revise before marking complete.",
        "Six-to-eight-page type specimen PDF, two coordinated applications, editable sources and research/license notes.",
        "Does the specimen teach the family's features while demonstrating attractive, readable and consistent typesetting in different contexts?",
        "Which aspect of type did you understand differently by the end of the course, and what skill will you practice next?"
      ]
    ]
  }
];
for(const {weeks,review,refs,...course} of designElectives){
 courses.push({...course,refs:refs.map(k=>"design_"+k),weeks:weeks.map(([title,lesson,task,videoKeys,videoCoverage,steps,deliverables,selfCheck,reflectionPrompt],i)=>{
  const videoResources=videoKeys.split(" ").map(k=>"design_"+k);
  return {id:course.id.replace(" ","-")+"-w"+(i+1),number:i+1,title,lesson,task,resource:videoResources[0],reading:videoCoverage,videoCoverage,videoResources,reflectionVideos:[...new Set([...videoResources,"design_"+review])],supplementalResources:[],steps:steps.split("|"),deliverables,selfCheck,reflectionPrompt};
 })});
}
