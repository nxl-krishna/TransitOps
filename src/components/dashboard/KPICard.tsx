import React from "react";
import { Card, CardContent, Typography, Box, Skeleton } from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";
import { SvgIconComponent } from "@mui/icons-material";
import { keyframes } from "@mui/system";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: SvgIconComponent;
  color: string;
  loading?: boolean;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
}

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const countIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  icon: Icon,
  color,
  loading,
  subtitle,
  trend,
}) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
        overflow: "hidden",
        animation: `${fadeIn} 0.4s ease-out`,
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: color,
          opacity: 0,
          transition: "opacity 0.25s",
        },
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 12px 24px rgba(15, 23, 42, 0.1)",
          borderColor: color,
          "&::before": {
            opacity: 1,
          },
        },
      }}
    >
      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            mb: 1.75,
          }}
        >
          <Typography
            variant="overline"
            sx={{
              color: "text.secondary",
              fontWeight: 700,
              letterSpacing: "0.5px",
              fontSize: "0.72rem",
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>
          <Box
            sx={{
              bgcolor: color,
              borderRadius: 2,
              width: 40,
              height: 40,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 4px 10px ${color}55`,
              transition: "transform 0.25s",
              "&:hover": {
                transform: "scale(1.08)",
              },
            }}
          >
            <Icon sx={{ fontSize: 22, color: "white" }} />
          </Box>
        </Box>

        {loading ? (
          <>
            <Skeleton variant="text" width="60%" height={40} sx={{ mb: 0.5 }} />
            <Skeleton variant="text" width="45%" height={18} />
          </>
        ) : (
          <>
            <Box sx={{ display: "flex", alignItems: "baseline", gap: 0.75 }}>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "text.primary",
                  animation: `${countIn} 0.35s ease-out`,
                }}
              >
                {value}
              </Typography>
              {trend && trend !== "neutral" && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: trend === "up" ? "success.main" : "error.main",
                  }}
                >
                  {trend === "up" ? (
                    <TrendingUp sx={{ fontSize: 18 }} />
                  ) : (
                    <TrendingDown sx={{ fontSize: 18 }} />
                  )}
                </Box>
              )}
            </Box>
            {subtitle && (
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  display: "block",
                  mt: 0.5,
                  fontSize: "0.8rem",
                }}
              >
                {subtitle}
              </Typography>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default KPICard;
