import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useCreateMasterApplication } from '@/hooks/use-master-application';

interface AddApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function AddApplicationDialog({ open, onOpenChange, onSuccess }: AddApplicationDialogProps) {
  const [formData, setFormData] = useState({
    application: '',
    linkApp: '',
  });

  const createMutation = useCreateMasterApplication();

  const resetForm = () => {
    setFormData({ application: '', linkApp: '' });
  };

  const handleSubmit = async () => {
    try {
      await createMutation.mutateAsync(formData);
      onOpenChange(false);
      resetForm();
      onSuccess();
    } catch (error) {
      console.error('Failed to create application:', error);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Application</DialogTitle>
          <DialogDescription>
            Create a new application for SSO management
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="add-application">Application Name</Label>
            <Input
              id="add-application"
              placeholder="Enter application name"
              value={formData.application}
              onChange={(e) => setFormData({ ...formData, application: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="add-linkApp">Application Link</Label>
            <Input
              id="add-linkApp"
              placeholder="example.pelindo.co.id"
              value={formData.linkApp}
              onChange={(e) => setFormData({ ...formData, linkApp: e.target.value })}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!formData.application || !formData.linkApp || createMutation.isPending}
          >
            {createMutation.isPending ? 'Creating...' : 'Create'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
