import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import CodeRounded from '@mui/icons-material/CodeRounded';
export default function SkillCard({item}){return <Card className="content-card skill-card"><CardContent><CodeRounded className="skill-icon"/><Typography variant="h2">{item.title}</Typography><Stack direction="row" flexWrap="wrap" gap={1}>{item.skills.map(s=><Chip key={s} label={s} size="small" variant="outlined"/>)}</Stack></CardContent></Card>}
