"use client";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";
import TimelineDot from "@mui/lab/TimelineDot";
import Typography from "@mui/material/Typography";
import { BookOpenText, GraduationCap } from "lucide-react";

export default function CustomizedTimeline({ educationData }) {
  console.log("Education Data in Timeline:", educationData);
  return (
    <Timeline position="alternate">
      {educationData.map((education, index) => (
        <TimelineItem key={index}>
          <TimelineOppositeContent
            align="right"
            variant="body2"
            sx={{
              color: "white",
              m: "auto 0",
            }}
          >
            {education.dateFrom} - {education.dateTo}
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineConnector />
            <TimelineDot>
              <BookOpenText />
            </TimelineDot>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent sx={{ py: "12px", px: 2 }}>
            <Typography variant="h6" component="span">
              {education.education}
            </Typography>
            <Typography>GPA/CGPA: {education.score} </Typography>
            <Typography>{education.institute}</Typography>
          </TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  );
}
