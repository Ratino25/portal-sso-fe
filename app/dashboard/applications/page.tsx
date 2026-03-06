'use client';

import { useState } from 'react';
import { Pencil, Trash2, Plus, Search, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { useMasterApplications } from '@/hooks/use-master-application';
import { MasterApplication } from '@/types/master-application.types';
import { AddApplicationDialog } from '@/components/master-application/add-application-dialog';
import { EditApplicationDialog } from '@/components/master-application/edit-application-dialog';
import { DeleteApplicationDialog } from '@/components/master-application/delete-application-dialog';

export default function ApplicationsPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<MasterApplication | null>(null);

  const { data, isLoading, refetch } = useMasterApplications({
    pageNumber,
    pageSize,
    searchTerm: searchTerm || undefined,
  });

  const handleSearch = () => {
    setSearchTerm(searchInput);
    setPageNumber(1);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleEdit = (app: MasterApplication) => {
    setSelectedApp(app);
    setIsEditDialogOpen(true);
  };

  const handleDelete = (app: MasterApplication) => {
    setSelectedApp(app);
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Applications</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="text-3xl font-bold tracking-tight mt-4">Applications</h1>
        <p className="text-muted-foreground mt-2">
          Manage SSO applications and configurations
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search applications..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleSearchKeyPress}
              className="pl-10"
            />
          </div>
          <Button onClick={handleSearch} variant="secondary" size="icon">
            <Search className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Application
        </Button>
      </div>

      <div className="rounded-xl border bg-card shadow">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Application Name</TableHead>
              <TableHead>Application Link</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                  Loading...
                </TableCell>
              </TableRow>
            ) : data?.items && data.items.length > 0 ? (
              data.items.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">{app.application}</TableCell>
                  <TableCell>
                    <a
                      href={`https://${app.linkApp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-primary hover:underline w-fit"
                    >
                      {app.linkApp}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleEdit(app)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDelete(app)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                  No applications found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {((pageNumber - 1) * pageSize) + 1} to {Math.min(pageNumber * pageSize, data.totalCount)} of {data.totalCount} results
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setPageNumber((prev) => Math.max(1, prev - 1))}
              disabled={!data.hasPrevious}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={() => setPageNumber((prev) => prev + 1)}
              disabled={!data.hasNext}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <AddApplicationDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSuccess={refetch}
      />

      <EditApplicationDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        application={selectedApp}
        onSuccess={refetch}
      />

      <DeleteApplicationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        application={selectedApp}
        onSuccess={refetch}
      />
    </div>
  );
}
