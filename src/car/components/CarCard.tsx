import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

interface ContentProps {
    img: string;
    title: string;
    description: string[];
}

function BuildCard({
    img,
    title,
    description,
}: ContentProps) {
    return (
        <Card
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <CardHeader title={title} />
            <Container
            sx={{display: "flex",
                flexDirection: "column-reverse",
                alignItems: "center"
            }}>
                <CardMedia
                component="img"
                image={img}
                alt={title}
                sx={{
                    width: "auto",
                    height: "450px",
                    objectFit: "cover",
                }}
            />
            <CardContent
                sx={{
                    display: "flex",
                    flexDirection: {
                        xs: "column",
                        md: "row",
                    }
                }}
            >
                {description.map((item, index) => (
                    <Typography
                        key={index}
                        variant="body1"
                        sx={{
                            flex: 1,
                            m: {xs: 1, md: 5},
                            textAlign: "justify",
                        }}
                    >
                        {item}
                    </Typography>
                ))}
            </CardContent>
            </Container>
        </Card>
    );
}

export default BuildCard;   