"use client"
import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Center,
  IconButton,
  Image,
  ListItem,
  Table,
  TableCaption,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tooltip,
  Tr,
  UnorderedList,
} from "@chakra-ui/react"
import { ImageCarousel } from "./carousel"
import { TrainWidget } from "./train";
export const SiteNavigation = () => {
  const [showContactInfo, setShowContactInfo] = useState(false);
  return (
    <Box>
      <Center>
        <Box paddingTop="10px">
          <Button 
            as={Link}
            href="/home"
            size="xs"
            variant="link"
            colorScheme="red"
          >
            Home
          </Button>
          <Button 
            as={Link}
            href="/projects"
            size="xs"
            variant="link"
            colorScheme="orange"
            paddingLeft="12px"
          >
            Projects
          </Button>
          <Button 
            as={Link}
            href="/resume"
            size="xs"
            variant="link"
            colorScheme="yellow"
            paddingLeft="12px"
          >
            Resumé
          </Button>
          <Button 
            as={Link}
            href="/writings"
            size="xs"
            variant="link"
            colorScheme="green"
            paddingLeft="12px"
          >
            Writings
          </Button>
          <Button
            size="xs"
            variant="link"
            colorScheme="blue"
            onClick={() => setShowContactInfo(!showContactInfo)}
            paddingLeft="12px"
          >
            Links
          </Button>
        </Box>
      </Center>
      { showContactInfo && <ContactInfoAndLinks /> }
    </Box>
  )
}

export const AboutMeBody = ({ carouselImages }: { carouselImages: string[] }) => {
  const [showInfoSuggestion, setShowInfoSuggestion] = useState(false);
  return (
    <Box textAlign={"center"}>
      <Center>
        <Box
          sx={{ 
            paddingTop: 4,
            maxWidth: 400,
          }}>
          <ImageCarousel images={carouselImages} />
        </Box>
      </Center>
      <Box
        onMouseEnter={() => setShowInfoSuggestion(true)} 
        onMouseLeave={() => setShowInfoSuggestion(false)}
      >
        <Text fontSize="xl" marginTop="15px">About Me!</Text>
        <Text fontSize="sm">
          {"I'm a Software Engineer currently living my best life in the 💖 of Queens, NY."}
        </Text>
        <Box sx={{paddingTop: "6px"}}>
          <Text fontSize="sm">
            {"When I'm not programming, some of my other hobbies include:"}
          </Text>
          <Text fontSize="xs">{"• railfanning"}</Text>
          <Text fontSize="xs">{"• playing bass guitar"}</Text>
          <Tooltip 
            label={
              <Box>
                Some of my favorites are (this was hard to pick):
                <UnorderedList>
                  <ListItem>Texas Chainsaw Massacre</ListItem>
                  <ListItem>Scream (all of them)</ListItem>
                  <ListItem>Hell House LLC</ListItem>
                  <ListItem>Child&apos;s Play</ListItem>
                  <ListItem>Halloween</ListItem>
                </UnorderedList>
              </Box>
            }
          >
            <Text color="orange" fontSize="xs">
              {"• watching horror movies"}
            </Text>
          </Tooltip>
          <Text fontSize="xs">{"• devouring chopped cheeses"}</Text>
          <Tooltip
            label={
              <Box>
                Some of my favorite games are:
                <UnorderedList>
                  <ListItem>Super Mario Sunshine</ListItem>
                  <ListItem>TLoZ: Majoras Mask</ListItem>
                  <ListItem>TLoZ: Ocarina of Time</ListItem>
                  <ListItem>Persona 3: FES</ListItem>
                  <ListItem>Final Fantasy X</ListItem>
                </UnorderedList>
              </Box>
            }
          >
            <Text 
              color="tomato" 
              fontSize="xs"
            >
              {"• and most importantly, gaming 🔪"}
            </Text>
          </Tooltip>
          {showInfoSuggestion && (
            <Center
              position={"absolute"} 
              paddingTop={"10px"}
              left={"50%"}
              transform={"translate(-50%, 0%)"}
            >
              <Text fontSize={"xx-small"} >
                {"• any text colored above can be hovered over for more info!"}
              </Text>
            </Center>
          )}
        </Box>
      </Box>
      <TrainWidget />
    </Box>
  )
}

const PROJECT_LINK_COLOR = "#00ffd1";

type ProjectEntry = {
  name: string;
  url?: string;
  summary: string;
  liveUrl?: string;
  technologies: string;
};

const projects: ProjectEntry[] = [
  {
    name: "transitdaemon",
    url: "https://github.com/briansukhnandan/transitdaemon",
    summary: "A realtime tracker for various transit systems across the US.",
    liveUrl: "https://transitdaemon.com/",
    technologies: "React, Next, Vercel",
  },
  {
    name: "Free Scriptures",
    url: "https://github.com/briansukhnandan/free-scriptures",
    summary: "An open-source web app for reviewing popular religious scriptures.",
    liveUrl: "https://free-scriptures.vercel.app/",
    technologies: "React, Next, Vercel",
  },
  {
    name: "Chip-8 Emulator",
    url: "https://github.com/briansukhnandan/chip8",
    summary: "A Chip-8 emulator written in Python. Features ~95% opcode accuracy and contains both unit tests as well as a testing ROM you can use to verify functionality.",
    technologies: "Python",
  },
  {
    name: "MCC Linux Mod Manager",
    url: "https://github.com/briansukhnandan/MCC-Linux-ModManager",
    summary: "A Mod Manager for Halo: The Master Chief Collection written in pure Bash. Features support for Halo Reach, CE, 2, and 3.",
    technologies: "Bash",
  },
];

const hackathons: ProjectEntry[] = [
  {
    name: "MakerHack@NYU 2019: Dumbo Renovation",
    summary: "This MakerHack was focused upon renovating the beloved neighborhood Dumbo in Brooklyn without hindering any small businesses. We created a map of Dumbo which used LED strips (controlled by the Arduino) to represent open businesses to ensure that construction wouldn't hinder them.",
    technologies: "Arduino, C++",
  },
  {
    name: "Tech-Festival@QC 2019: Health & Technology",
    summary: "This Tech Festival was focused upon improving Healthcare Technology by creating tools that one may use in the industry. Worked in a team of 2 to design a GUI to display symptoms that may occur at a randomly selected body part. Makes use of Tkinter and the Priaid API.",
    technologies: "Python",
  },
  {
    name: "CUNY-Hackathon@Baruch 2019: Environmental & Social Impact",
    summary: "This CUNY Hackathon we decided to build a standard HTML page named Plan-It Eco which allows users to create events surrounding environmental cleanup or de-trashing. The events are then posted on the homepage of the website, similar to a messaging board like Reddit.",
    technologies: "HTML/CSS/JavaScript",
  },
  {
    name: "Global-Game-Jam@Microsoft 2020: Repair & Sustainability",
    summary: 'This Global Game Jam was focused around the theme of Repair and sustainability. Worked in a team of 3 to design a 2D Top-Down RPG named "Shuttle Trouble" based around the idea of repairing a space ship. Features a handful of scripts written in C# to enhance gameplay such as a combat system, bosses/enemies, etc.',
    technologies: "Unity2D, C#",
  },
];

const ProjectTable = ({ title, entries }: { title: string; entries: ProjectEntry[] }) => (
  <Table
    role="table"
    variant="simple"
    size="sm"
    overflowWrap="anywhere"
    sx={{
      tableLayout: "fixed",
      "&, & tbody, & tbody tr": { display: { base: "block", md: "revert" } },
      "& thead": {
        position: { base: "absolute", md: "static" },
        clipPath: { base: "inset(50%)", md: "none" },
        width: { base: "1px", md: "auto" },
        height: { base: "1px", md: "auto" },
        overflow: { base: "hidden", md: "visible" },
      },
      "& tbody :is(th, td)": {
        display: { base: "block", md: "table-cell" },
        verticalAlign: "top",
        whiteSpace: "normal",
      },
      "& tbody :is(th, td):not(:last-child)": {
        borderBottomWidth: { base: 0, md: "1px" },
      },
    }}
  >
    <TableCaption placement="top" display={{ base: "block", md: "table-caption" }} fontSize="md">
      {title}
    </TableCaption>
    <Thead role="rowgroup">
      <Tr role="row">
        <Th role="columnheader" scope="col" width="25%">Name</Th>
        <Th role="columnheader" scope="col" width="50%">Summary</Th>
        <Th role="columnheader" scope="col" width="25%">Technologies</Th>
      </Tr>
    </Thead>
    <Tbody role="rowgroup">
      {entries.map(({ name, url, summary, liveUrl, technologies }) => (
        <Tr key={name} role="row">
          <Td as="th" role="rowheader" scope="row" fontWeight="semibold">
            {url ? <a href={url} style={{ color: PROJECT_LINK_COLOR }}>{name}</a> : name}
          </Td>
          <Td role="cell">
            {summary}
            {liveUrl && (
              <>
                <br />
                <a href={liveUrl} style={{ color: PROJECT_LINK_COLOR }}>
                  Click here to see it live!
                </a>
              </>
            )}
          </Td>
          <Td role="cell">
            <Text as="span" aria-hidden="true" display={{ base: "inline", md: "none" }} fontWeight="semibold" marginEnd={2}>
              Technologies
            </Text>
            {technologies}
          </Td>
        </Tr>
      ))}
    </Tbody>
  </Table>
);

export const ProjectsAndHackathonsBody = () => (
  <Box paddingTop={2} width={{ base: "100%", md: "80%" }} paddingX={{ base: 4, md: 0 }} marginX="auto">
    <Box textAlign="center" color={PROJECT_LINK_COLOR} fontSize="x-small">
      * text in this color can be clicked!
    </Box>
    <ProjectTable title="Projects" entries={projects} />
    <Box paddingTop={9}>
      <ProjectTable title="Hackathons" entries={hackathons} />
    </Box>
  </Box>
);

const ContactInfoAndLinks = () => {
  const iconMap = {
    GITHUB: <Image src="/images/icons/github.svg" boxSize="32px" alt="github" />,
    LINKEDIN: <Image src="/images/icons/linkedin.svg" boxSize="32px" alt="linkedin" />,
    STEAM: <Image src="/images/icons/steam.svg" boxSize="32px" alt="steam" />,
    YOUTUBE: <Image src="/images/icons/youtube.svg" boxSize="32px" alt="youtube" />,
    TWITTER: <Image src="/images/icons/twitter.svg" boxSize="32px" alt="twitter" />
  };

  return (
    <Center paddingTop={"12px"}>
      <Box borderWidth={"2px"} borderRadius={"5px"} padding="8px">
        <Box display={"flex"} gap={"8px"}>
          <IconButton 
            aria-label="Github Icon" 
            icon={iconMap["GITHUB"]} 
            onClick={() => window.open("https://github.com/briansukhnandan")}
          />
          <IconButton 
            aria-label="LinkedIn Icon" 
            icon={iconMap["LINKEDIN"]} 
            onClick={() => window.open("https://linkedin.com/in/briansukhnandan")}
          />
          <IconButton
            aria-label="Steam Icon"
            icon={iconMap["STEAM"]}
            onClick={() => window.open("https://steamcommunity.com/id/dbz0wn4g3")}
          />
          <IconButton 
            aria-label="YouTube Icon" 
            icon={iconMap["YOUTUBE"]} 
            onClick={() => window.open("https://youtube.com/@deltaregalia")}
          />
          <IconButton 
            aria-label="Twitter Icon" 
            icon={iconMap["TWITTER"]} 
            onClick={() => window.open("https://x.com/deltaregalia")}
          />
        </Box>
        <Box paddingTop={"8px"}>
          <Tooltip 
            label={(
              <Box textAlign={"center"}>
                Email: briansukhnandan@gmail.com
                <br/>
                Click to copy!
              </Box>
            )}
          >
            <Center>
              <Button 
                width={"100%"}
                size={"sm"}
                onClick={() => {
                  navigator.clipboard.writeText("briansukhnandan@gmail.com");
                }}
              >
                Email Me!
              </Button>
            </Center>
          </Tooltip>
        </Box>
      </Box>
    </Center>
  )
}
