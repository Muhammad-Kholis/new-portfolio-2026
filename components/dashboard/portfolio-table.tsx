"use client"

import Link from "next/link"

import { uiDictionary } from "@/data/i18n"
import { getProjectHref, projectsData } from "@/data/projects"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function PortfolioTable() {
  const { t } = useLanguage()

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {t(uiDictionary.dashboard.tableTitle)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Discipline</TableHead>
              <TableHead className="hidden sm:table-cell">Client</TableHead>
              <TableHead className="hidden md:table-cell">Year</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projectsData.map((project) => (
              <TableRow key={project.slug}>
                <TableCell className="font-medium">
                  <Link
                    href={getProjectHref(project)}
                    className="hover:underline"
                  >
                    {t(project.title)}
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="text-[11px]">
                    {t(uiDictionary.disciplines[project.discipline])}
                  </Badge>
                </TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {project.client}
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {project.year}
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline" className="text-[11px]">
                    {project.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
