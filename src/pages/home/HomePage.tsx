import type { JSX } from "react";
import { Box, Container, Stack, keyframes } from "@mui/material";
import {
  BunDark,
  MaterialUIDark,
  ReactDark,
  TypeScript,
  ViteDark,
} from "@fdorantesm/react-skill-icons";

const techIcons = [
  { label: "React", Icon: ReactDark },
  { label: "TypeScript", Icon: TypeScript },
  { label: "Vite", Icon: ViteDark },
  { label: "Material UI", Icon: MaterialUIDark },
  { label: "Bun", Icon: BunDark },
];

const pulse = keyframes`
  0% { transform: scale(0.9); }
  50% { transform: scale(1); }
  100% { transform: scale(0.9); }
`;

const swing = keyframes`
  0% { transform: translateY(0); }
  30% { transform: translateY(-6px); }
  60% { transform: translateY(3px); }
  100% { transform: translateY(0); }
`;

/**
 * Minimal landing content showing project name and stack icons.
 */
export function HomePage(): JSX.Element {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={4} alignItems="center" textAlign="center">
          <Stack
            direction="row"
            spacing={3}
            justifyContent="center"
            alignItems="center"
          >
            {techIcons.map(({ label, Icon }, index) => (
              <Box
                key={label}
                sx={{
                  display: "inline-flex",
                  animation: `${
                    index % 2 === 0 ? pulse : swing
                  } 1.6s ease-in-out ${index * 0.12}s infinite`,
                }}
                aria-label={`${label} logo loading animation`}
              >
                <Icon width={32} height={32} aria-label={label} />
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
